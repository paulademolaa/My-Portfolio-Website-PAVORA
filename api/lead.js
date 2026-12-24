// Vercel serverless function: POST /api/lead
// Receives the project brief from the website assistant and emails it to you.
//
// Set these in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY   your key from https://resend.com (free plan is fine)
//   LEAD_TO_EMAIL    where briefs should go (your inbox)
//   LEAD_FROM_EMAIL  optional, e.g. "PAVORA <hello@yourdomain.com>"
//                    (needs a verified domain in Resend; defaults to Resend's test sender)
//
// Nothing secret lives in the code, so the repo can stay public.

// ---- Security guards -------------------------------------------------------
// Only accept briefs sent from this website (not from other sites or scripts
// that copy the address). Extra allowed origins can be listed, comma separated,
// in the SITE_ORIGINS environment variable, e.g. "https://pavorastudio.com".
function sameSite(req) {
  const origin = req.headers.origin || req.headers.referer || "";
  let host = "";
  try {
    host = new URL(origin).host;
  } catch {
    return false;
  }
  const extra = String(process.env.SITE_ORIGINS || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean)
    .map((o) => {
      try {
        return new URL(o).host;
      } catch {
        return o;
      }
    });
  return host === req.headers.host || extra.includes(host) || /^localhost(:\d+)?$/.test(host) || /^127\.0\.0\.1(:\d+)?$/.test(host);
}

// Simple rate limit: at most 5 briefs per visitor (IP address) every 15 minutes.
// It lives in the function's memory, so it slows down spam bursts; for a hard
// limit across all servers, add a rate limit rule in Vercel's Firewall.
const hits = new Map();
const WINDOW = 15 * 60 * 1000;
function tooMany(req) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory small
  return recent.length > 5;
}

// Files a visitor can attach: documents and images only (no programs, scripts,
// web pages or archives). Each file's first bytes must match its type.
const FILE_TYPES = {
  pdf: ["JVBER"], // %PDF
  png: ["iVBORw0KGgo"],
  jpg: ["/9j/"],
  jpeg: ["/9j/"],
  gif: ["R0lGOD"],
  webp: ["UklGR"], // RIFF
  docx: ["UEsDB"], // zip-based Office files
  pptx: ["UEsDB"],
  xlsx: ["UEsDB"],
  doc: ["0M8R4K"], // older Office files
  ppt: ["0M8R4K"],
  txt: null, // plain text: no fixed first bytes
};
function allowedFile(name, base64) {
  const ext = String(name).toLowerCase().split(".").pop();
  if (!(ext in FILE_TYPES)) return false;
  const starts = FILE_TYPES[ext];
  return !starts || starts.some((s) => base64.startsWith(s));
}

const clean = (v, max = 2000) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
// make pasted inspiration links clickable in the email
const linkify = (s) => s.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color:#2563eb">$1</a>');
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Block requests that don't come from this website, aren't JSON, or come too often
  if (!sameSite(req)) return res.status(403).json({ error: "Not allowed" });
  if (!String(req.headers["content-type"] || "").includes("application/json")) {
    return res.status(415).json({ error: "Send JSON" });
  }
  if (tooMany(req)) {
    res.setHeader("Retry-After", "900");
    return res.status(429).json({ error: "Too many briefs. Please try again in 15 minutes." });
  }

  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !LEAD_TO_EMAIL) {
    return res.status(503).json({ error: "Email is not set up yet" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  body ||= {};

  // Bots fill hidden fields — quietly accept and drop
  if (body.website) return res.status(200).json({ ok: true });

  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    service: clean(body.service, 120),
    timeline: clean(body.timeline, 120),
    budget: clean(body.budget, 120),
    details: String(body.details ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ").trim().slice(0, 12000),
    page: clean(body.page, 200),
  };

  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email) || lead.details.length < 10) {
    return res.status(400).json({ error: "Please include a name, a valid email and a few project details" });
  }

  // Inspiration files attached in the chat (documents and images only), max 5 / ~3 MB
  const MAX_BYTES = 3.2 * 1024 * 1024;
  let total = 0;
  const attachments = (Array.isArray(body.attachments) ? body.attachments : [])
    .slice(0, 5)
    .map((a) => ({
      filename: clean(a?.filename, 120).replace(/[\\/:*?"<>|]/g, "_") || "attachment",
      content: typeof a?.content === "string" ? a.content.replace(/[^A-Za-z0-9+/=]/g, "") : "",
    }))
    .filter((a) => {
      const bytes = Math.floor((a.content.length * 3) / 4);
      if (!a.content || !allowedFile(a.filename, a.content) || total + bytes > MAX_BYTES) return false;
      total += bytes;
      return true;
    });

  const rows = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Service", lead.service || "Not given"],
    ["Timeline", lead.timeline || "Not given"],
    ["Budget", lead.budget || "Not given"],
    ["Files", attachments.length ? attachments.map((a) => a.filename).join(", ") : "None"],
    ["Sent from", lead.page || "/"],
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="margin:0 0 16px">New project brief from the website assistant</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#64748b;width:110px">${k}</td><td style="padding:6px 0"><b>${escape(v)}</b></td></tr>`).join("")}
      </table>
      <h3 style="margin:24px 0 8px">Project details</h3>
      <p style="white-space:pre-wrap;line-height:1.6;margin:0">${linkify(escape(lead.details))}</p>
      ${attachments.length ? `<p style="color:#64748b;font-size:13px;margin-top:16px">📎 ${attachments.length} file(s) attached to this email.</p>` : ""}
      <p style="color:#64748b;font-size:13px;margin-top:24px">Reply to this email to answer ${escape(lead.name)} directly.</p>
    </div>`;

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${lead.details}`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: LEAD_FROM_EMAIL || "PAVORA Assistant <onboarding@resend.dev>",
        to: [LEAD_TO_EMAIL],
        reply_to: lead.email,
        subject: `New brief: ${lead.service || "Project"} from ${lead.name}`,
        html,
        text,
        ...(attachments.length ? { attachments } : {}),
      }),
    });
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text());
      return res.status(502).json({ error: "Could not send the email" });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(502).json({ error: "Could not send the email" });
  }
}
