import { useState } from "react";
import Icon from "../components/Icons.jsx";
import Reveal from "../components/Reveal.jsx";
import Select from "../components/Select.jsx";
import { serviceOptions } from "../data/content.js";
import { openBooking } from "../assistant/calendly.js";
import { site, socialLinks, stats } from "../data/site.js";
import { useSeo } from "../components/Seo.jsx";
import { Eyebrow, sectionHeading } from "../components/PageTitle.jsx";
import HeroBackground from "../components/HeroBackground.jsx";

// Form fields: filled dark boxes with small capital labels (Orenza style)
const inputClass =
  "w-full rounded-[10px] border border-ink-800 bg-ink-950 px-4 py-3.5 leading-[1.6] text-white placeholder:text-slate-500 transition-all duration-300 hover:border-slate-500/60 focus:border-blue-500 focus:ring-4 focus:ring-blue-600/20 focus:outline-none";
const labelClass = "text-xs leading-[1.4] font-medium tracking-[0.12em] text-slate-400 uppercase";

function Field({ label, id, children, className = "" }) {
  return (
    <label htmlFor={id} className={`flex flex-1 cursor-pointer flex-col gap-2 ${className}`}>
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

// One block in the left info column: dot label, then content, with a line underneath
function InfoBlock({ label, children }) {
  return (
    <div className="flex flex-col gap-3 border-b border-ink-800 pb-7">
      <Eyebrow>{label}</Eyebrow>
      {children}
    </div>
  );
}

// Places in the "Where I work" section (Vesper style)
const places = [
  { name: "Lagos, Nigeria", meta: "WAT, UTC+1", text: "Home studio for brand, design and development." },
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
      <h2 className="font-display text-[32px] leading-[1.1] font-bold tracking-[-0.025em] md:text-[40px]">
        Prefer Upwork? <span className="text-white/70">Hire me there.</span>
      </h2>
      <p className="leading-[1.6]">
        Start a contract with Upwork’s payment protection and read verified client reviews.
      </p>
      <div className="flex gap-7 py-1">
        {show.map((s) => (
          <div key={s.label} className="flex flex-col gap-0.5">
            <span className="font-display text-2xl leading-[1.3] font-medium">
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
  useSeo({ title: "Contact", description: "Start a project with Paul Ademola. Book a free call or send your project details, and get a clear plan for your brand, website or app." });
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", details: "" });
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // There's no server, so the form opens the visitor's email app with the
  // message filled in. Add your email in src/data/site.js to switch this on.
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!site.email) {
      window.open(site.links.upwork, "_blank", "noreferrer");
      return;
    }
    const subject = encodeURIComponent(`New project inquiry: ${form.service || "General"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "-"}\nService: ${form.service}\n\n${form.details}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      {/* Hero card (Orenza style) with the Home background */}
      <section className="px-3 pt-[82px] md:px-4 md:pt-[92px]">
        <div className="relative isolate mx-auto flex min-h-[480px] max-w-[1440px] flex-col justify-between gap-12 overflow-hidden rounded-[14px] border border-ink-800 bg-ink-900 px-5 pt-6 pb-7 md:min-h-[580px] md:px-10 md:pt-8 md:pb-9">
          <HeroBackground edge="rgba(13,22,49,0.9)" className="-z-10" />
          <Reveal className="flex items-center justify-between gap-4">
            <Eyebrow>Contact</Eyebrow>
            <span className="flex items-center gap-2 text-xs leading-[1.4] font-medium tracking-[0.12em] text-slate-400 uppercase">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-500 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-blue-500" />
              </span>
              Open for new projects
            </span>
          </Reveal>

          <h1 className="max-w-[1100px] font-display text-[44px] leading-[1] font-bold tracking-[-0.035em] sm:text-[60px] md:text-[80px] lg:text-[96px]">
            <span className="line-mask" style={{ "--delay": "120ms" }}>
              <span>
                Tell me what you're building. <span className="text-slate-500">Let's make it real.</span>
              </span>
            </span>
          </h1>

          <Reveal delay={240} className="flex items-end justify-between gap-6 border-t border-ink-800 pt-6">
            <p className="max-w-[460px] text-lg leading-[1.6] text-slate-300">
              Have a logo, website, app or pitch deck in mind? Tell me a little about it.
            </p>
            <span className="hidden items-center gap-2 text-xs font-medium tracking-[0.12em] text-slate-400 uppercase sm:flex">
              Scroll
              <span className="size-1.5 animate-bounce rounded-full bg-white" />
            </span>
          </Reveal>
        </div>
      </section>

      {/* Info + form */}
      <section className="container-page grid gap-12 pt-16 md:pt-24 lg:grid-cols-[380px_1fr] lg:gap-16">
        {/* Left: ways to reach me */}
        <Reveal className="flex flex-col gap-7">
          {site.email && (
            <InfoBlock label="Prefer email?">
              <a
                href={`mailto:${site.email}`}
                className="w-fit font-display text-[24px] leading-[1.2] font-medium break-all text-white transition-colors hover:text-blue-400 md:text-[28px]"
              >
                {site.email}
              </a>
            </InfoBlock>
          )}
          <InfoBlock label="Prefer to talk?">
            <button
              type="button"
              onClick={() => openBooking()}
              className="group flex w-fit cursor-pointer items-center gap-2 font-display text-[22px] leading-[1.3] font-medium text-white transition-colors hover:text-blue-400"
            >
              Book a free 30-min call
              <Icon
                name="arrow-up-right"
                className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </InfoBlock>
          <InfoBlock label="Response time">
            <p className="text-lg leading-[1.5] text-white">Usually within a few hours.</p>
          </InfoBlock>
          <div className="flex flex-col gap-3">
            <Eyebrow>Follow</Eyebrow>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <UpworkCard />
        </Reveal>

        {/* Right: the form */}
        <Reveal delay={150} className="self-start">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-[14px] border border-ink-800 bg-ink-900 p-5 md:p-8"
          >
            <h2 className="mb-1 font-display text-[28px] leading-[1.15] font-bold tracking-[-0.02em] md:text-[36px]">
              Tell me about <span className="text-slate-500">your project</span>
            </h2>
            <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
              <Field label="Your name" id="name">
                <input id="name" name="name" required value={form.name} onChange={update} placeholder="Enter your name" className={inputClass} />
              </Field>
              <Field label="Email address" id="email">
                <input id="email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com" className={inputClass} />
              </Field>
            </div>
            <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
              <Field label="Company (optional)" id="company">
                <input id="company" name="company" value={form.company} onChange={update} placeholder="Your company" className={inputClass} />
              </Field>
              <Select
                label="Service"
                name="service"
                placeholder="Select a service"
                options={serviceOptions}
                value={form.service}
                onChange={(service) => setForm({ ...form, service })}
                labelClassName={labelClass}
                fieldClassName="rounded-[10px] bg-ink-950"
              />
            </div>
            <Field label="Tell me about your project" id="details">
              <textarea
                id="details"
                name="details"
                rows={6}
                value={form.details}
                onChange={update}
                placeholder="What are you building? What would success look like?"
                className={`${inputClass} resize-none`}
              />
            </Field>

            <button
              type="submit"
              className="group flex h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[10px] bg-white text-[13px] font-semibold tracking-[0.06em] text-ink-950 uppercase transition-all duration-300 ease-(--ease-premium) hover:bg-blue-100 active:scale-[0.99]"
            >
              <span className="size-1.5 rounded-full bg-blue-600 transition-transform duration-300 group-hover:scale-150" />
              Send inquiry
            </button>
            {sent && (
              <span className="animate-fade-in flex items-center gap-2 text-sm text-slate-400">
                <Icon name="check" className="size-4 text-blue-500" />
                Your email app should open with the message ready.
              </span>
            )}
          </form>
        </Reveal>
      </section>

      {/* Where I work (Vesper style) */}
      <section className="container-page flex flex-col gap-10 pt-24 pb-28 md:pt-32 lg:pb-[120px]">
        <Reveal className="flex flex-col items-start gap-4">
          <Eyebrow>Where I work</Eyebrow>
          <h2 className={sectionHeading}>
            Based in Lagos, <span className="text-slate-500">working worldwide</span>
          </h2>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-3 md:gap-8">
          {places.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="flex flex-col gap-2 border-t border-ink-800 pt-6">
              <h3 className="font-display text-2xl leading-[1.2] font-bold tracking-[-0.02em]">{p.name}</h3>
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
