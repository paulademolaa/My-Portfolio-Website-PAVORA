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

  const fromContact = body.source === "contact";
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

  // Branded email: navy header with the PAVORA logo, white card, reply button
  const logo = "https://pavorastudio.com/images/email-logo.png";
  const replyHref = `mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent(`Re: your ${lead.service || "project"} brief`)}`;
  const html = `
  <div style="margin:0;padding:24px 12px;background:#eef2f7;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;margin:0 auto;border-collapse:separate;background:#ffffff;border-radius:16px;overflow:hidden">
      <tr>
        <td style="background:#080F25;padding:26px 32px">
          <img src="${logo}" width="150" height="48" alt="PAVORA" style="display:block;border:0;outline:none;width:150px;height:48px">
        </td>
      </tr>
      <tr>
        <td style="padding:32px 32px 8px">
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#2563EB;font-weight:bold">${fromContact ? "New enquiry from your contact form" : "New project brief"}</p>
          <h1 style="margin:0 0 24px;font-size:22px;line-height:1.3;color:#0f172a">${escape(lead.service || "A new project")} from ${escape(lead.name)}</h1>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
            ${rows
              .map(
                ([k, v]) =>
                  `<tr><td style="padding:10px 12px 10px 0;border-top:1px solid #e2e8f0;color:#64748b;font-size:14px;width:110px;vertical-align:top">${k}</td><td style="padding:10px 0;border-top:1px solid #e2e8f0;font-size:14px;font-weight:bold;color:#0f172a">${escape(v)}</td></tr>`,
              )
              .join("")}
          </table>
          <p style="margin:28px 0 8px;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#64748b;font-weight:bold">Project details</p>
          <div style="padding:16px 18px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;font-size:15px;line-height:1.6;white-space:pre-wrap;color:#0f172a">${linkify(escape(lead.details))}</div>
          ${attachments.length ? `<p style="color:#64748b;font-size:13px;margin:14px 0 0">📎 ${attachments.length} file(s) attached to this email.</p>` : ""}
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0 8px">
            <tr>
              <td style="background:#2563EB;border-radius:999px">
                <a href="${replyHref}" style="display:inline-block;padding:13px 24px;font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none">Reply to ${escape(lead.name)}</a>
              </td>
            </tr>
          </table>
          <p style="color:#64748b;font-size:13px;margin:8px 0 28px">Or just hit reply. It goes straight to ${escape(lead.email)}.</p>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;color:#94a3b8;font-size:12px">
          ${fromContact ? "Sent from the contact form" : "Sent by the PAVORA assistant"} on <a href="https://pavorastudio.com" style="color:#2563EB;text-decoration:none">pavorastudio.com</a>
        </td>
      </tr>
    </table>
  </div>`;

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${lead.details}`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // pavorastudio.com is verified in Resend, so briefs come from your own address
        from: LEAD_FROM_EMAIL || `${fromContact ? "PAVORA Website" : "PAVORA Assistant"} <hello@pavorastudio.com>`,
        to: [LEAD_TO_EMAIL],
        reply_to: lead.email,
        subject: `${fromContact ? "New enquiry" : "New brief"}: ${lead.service || "Project"} from ${lead.name}`,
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
