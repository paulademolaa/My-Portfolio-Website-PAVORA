import { useState } from "react";
import Icon from "../components/Icons.jsx";
import Reveal from "../components/Reveal.jsx";
import Select from "../components/Select.jsx";
import { serviceOptions } from "../data/content.js";
import { openBooking } from "../assistant/calendly.js";
import { site, socialLinks, stats } from "../data/site.js";
import { useSeo } from "../components/Seo.jsx";
import { Eyebrow, pageHeading, sectionHeading } from "../components/PageTitle.jsx";
import Button from "../components/Button.jsx";
import LocalTime from "../components/LocalTime.jsx";
import { Selected } from "../components/FigmaCursor.jsx";
import { TypeLine, TypeWords } from "../components/Typing.jsx";

// Form fields: underline only, with small capital labels (Vesper style)
const inputClass =
  "w-full border-0 border-b border-ink-700 bg-transparent px-0 py-3 leading-[1.6] text-white placeholder:text-slate-500 transition-colors duration-300 hover:border-slate-500/60 focus:border-blue-500 focus:outline-none";
const labelClass = "text-xs leading-[1.4] font-medium tracking-[0.12em] text-slate-400 uppercase";

function Field({ label, id, children, className = "" }) {
  return (
    <label htmlFor={id} className={`flex flex-1 cursor-pointer flex-col gap-2 ${className}`}>
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

// One row in the details card: small label, then the value
function InfoRow({ label, children, last = false }) {
  return (
    <div className={`flex flex-col gap-2 py-5 ${last ? "" : "border-b border-ink-800"}`}>
      <span className={labelClass}>{label}</span>
      {children}
    </div>
  );
}

// Places in the "Where I work" section (Vesper style)
const places = [
  { name: "Lagos, Ibadan & Ijebu Ode", meta: "In person, WAT", text: "Meet face to face for logo, brand, website and app projects." },
  { name: "Remote", meta: "Worldwide", text: "Working with clients in the US, Europe and Africa." },
  { name: "On video", meta: "Free 30-min call", text: "Talk through your idea, timeline and next steps." },
];

// Green "Hire me on Upwork" card
function UpworkCard() {
  const show = stats.filter((s) => s.label !== "Years of experience");

  return (
    <div className="group relative flex flex-col gap-5 overflow-hidden rounded-[20px] bg-upwork p-8 transition-transform duration-500 ease-(--ease-premium) hover:-translate-y-1">
      <span className="pointer-events-none absolute -top-[90px] -right-[90px] size-[200px] rounded-full border-[22px] border-white/10 transition-transform duration-700 group-hover:scale-125" />
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-[14px] bg-white text-upwork">
          <Icon name="upwork" className="size-[26px]" />
        </span>
        <span className="rounded-full bg-upwork-dark px-3 py-1.5 text-[13px] font-medium">
          Hire with confidence
        </span>
      </div>
      <h2 className="font-display text-[32px] leading-[1.1] font-semibold tracking-[-0.025em] md:text-[40px]">
        Prefer Upwork? <span className="text-white/70">Hire me there.</span>
      </h2>
      <p className="leading-[1.6]">
        Start a contract with Upwork’s payment protection and read verified client reviews.
      </p>
      <div className="flex gap-7 py-1">
        {show.map((s) => (
          <div key={s.label} className="flex flex-col gap-0.5">
            <span className="font-display text-2xl leading-[1.3] font-semibold">
              {s.value}
              {s.suffix}
            </span>
            <span className="text-sm leading-[1.6] opacity-80">{s.label}</span>
          </div>
        ))}
      </div>
      <a
        href={site.links.upwork}
        target="_blank"
        rel="noreferrer"
        className="group/btn inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-white px-[22px] py-3.5 text-[15px] font-medium text-upwork-dark transition-all duration-300 hover:bg-blue-100 active:scale-95"
      >
        Hire Me on Upwork
        <Icon
          name="arrow-up-right"
          className="size-[18px] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      </a>
    </div>
  );
}

export default function Contact() {
  useSeo({ title: "Hire a Brand & Web Designer in Lagos or Ibadan", description: "Start a project with PAVORA. Book a free call or send your project details and get a clear plan for your brand, website or app. Lagos, Ibadan, Ijebu Ode or remote." });
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", details: "", website: "" });
  const [status, setStatus] = useState("idle"); // idle, sending, sent, error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Sends the enquiry straight to Paul's inbox (through Resend, like the
  // Ask PAVORA briefs). If that ever fails, the visitor can email instead.
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          name: form.name,
          email: form.email,
          service: form.service,
          details: form.company ? `Company: ${form.company}\n\n${form.details}` : form.details,
          page: "/contact",
          website: form.website,
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("sent");
      setForm({ name: "", email: "", company: "", service: "", details: "", website: "" });
    } catch {
      setStatus("error");
    }
  };
  const mailBody = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "-"}\nService: ${form.service}\n\n${form.details}`,
  );

  return (
    <>
      {/* Header (Vesper style) */}
      <section className="container-page pt-[150px] md:pt-[190px]">
        <div className="flex flex-col items-start gap-5">
          <Reveal>
            <Eyebrow>Enquiries</Eyebrow>
          </Reveal>
          <h1 className={`max-w-[1000px] ${pageHeading}`}>
            <span className="line-mask line-mask-roomy" style={{ "--delay": "120ms" }}>
              <span>
                Tell me what you're <TypeWords words={["building.", "launching.", "designing.", "dreaming up."]} />{" "}
                <span className="text-slate-500">Let's make it real.</span>
              </span>
            </span>
          </h1>
          <Reveal delay={240} as="p" className="max-w-[560px] text-lg leading-[1.6] text-slate-400">
            <TypeLine text={`New projects, collaborations or questions. I read every message and usually reply ${site.replyTime}.`} />
          </Reveal>
        </div>
        <div className="mt-14 h-px w-full bg-ink-800 md:mt-16" />
      </section>

      {/* Form + details */}
      <section className="container-page grid gap-12 pt-12 md:pt-16 lg:grid-cols-[1fr_380px] lg:gap-20">
        {/* Left: the form */}
        <Reveal>
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            {/* left empty by people; bots fill it in and get quietly ignored */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={update}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <Eyebrow>Project enquiry</Eyebrow>
            <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-10">
              <Field label="Name" id="name">
                <input id="name" name="name" required value={form.name} onChange={update} placeholder="Your name" className={inputClass} />
              </Field>
              <Field label="Email" id="email">
                <input id="email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com" className={inputClass} />
              </Field>
              <Field label="Company (optional)" id="company">
                <input id="company" name="company" value={form.company} onChange={update} placeholder="Where you work" className={inputClass} />
              </Field>
              <Select
                label="Project type"
                name="service"
                placeholder="Select a service"
                options={serviceOptions}
                value={form.service}
                onChange={(service) => setForm({ ...form, service })}
                labelClassName={labelClass}
                line
              />
            </div>
            <Field label="Message" id="details">
              <textarea
                id="details"
                name="details"
                rows={5}
                value={form.details}
                onChange={update}
                placeholder="Tell me what you're building, the timeline and anything else worth knowing."
                className={`${inputClass} resize-none`}
              />
            </Field>
            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit" icon="arrow-up-right" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </Button>
              {status === "sent" && (
                <span className="animate-fade-in flex items-center gap-2 text-sm text-slate-300" role="status">
                  <Icon name="check" className="size-4 text-blue-500" />
                  Thanks! Your message is on its way. I'll reply {site.replyTime}.
                </span>
              )}
              {status === "error" && (
                <span className="animate-fade-in text-sm text-slate-400" role="alert">
                  That didn't send. Please{" "}
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`New project enquiry: ${form.service || "General"}`)}&body=${mailBody}`}
                    className="text-blue-400 underline-offset-4 hover:underline"
                  >
                    email me directly
                  </a>
                  .
                </span>
              )}
            </div>
          </form>
        </Reveal>

        {/* Right: details card + Upwork */}
        <Reveal delay={150} className="flex flex-col gap-5 self-start">
          <div className="glass-card rounded-[14px] px-6 py-1">
            {site.email && (
              <InfoRow label="Email">
                <a href={`mailto:${site.email}`} className="w-fit font-medium break-all text-white transition-colors hover:text-blue-400">
                  {site.email}
                </a>
              </InfoRow>
            )}
            <InfoRow label="Response time">
              <p className="text-slate-300">Usually {site.replyTime}</p>
            </InfoRow>
            <InfoRow label="Local time">
              <LocalTime showYours className="text-slate-300" />
            </InfoRow>
            <InfoRow label="Prefer to talk?">
              <button
                type="button"
                onClick={() => openBooking()}
                className="group flex w-fit cursor-pointer items-center gap-1.5 font-medium text-white transition-colors hover:text-blue-400"
              >
                Book a free 30-min call
                <Icon
                  name="arrow-up-right"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </InfoRow>
            <InfoRow label="Follow" last>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {socialLinks.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="text-slate-300 transition-colors hover:text-white">
                    {l.label}
                  </a>
                ))}
              </div>
            </InfoRow>
          </div>
          <UpworkCard />
        </Reveal>
      </section>

      {/* Where I work (Vesper style) */}
      <section className="container-page flex flex-col gap-10 pt-24 pb-28 md:pt-32 lg:pb-[120px]">
        <div className="mb-4 h-px w-full bg-ink-800 md:mb-8" />
        <Reveal className="flex flex-col items-start gap-4">
          <Eyebrow>Where I work</Eyebrow>
          <h2 className={sectionHeading}>
            Based in Lagos,{" "}
            <Selected label="Client">
              <span className="text-slate-500">working worldwide</span>
            </Selected>
          </h2>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-3 md:gap-8">
          {places.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="flex flex-col gap-2 border-t border-ink-800 pt-6">
              <h3 className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.02em]">{p.name}</h3>
              <p className="text-xs leading-[1.4] font-medium tracking-[0.12em] text-blue-400 uppercase">{p.meta}</p>
              <p className="mt-1 leading-[1.6] text-slate-400">{p.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="flex">
          <span className="flex items-center gap-3 rounded-full border border-ink-800 bg-ink-900 px-5 py-3 text-sm text-slate-300">
            <span className="size-1.5 shrink-0 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
            Open for new projects. Message me to check dates.
          </span>
        </Reveal>
      </section>
    </>
  );
}
