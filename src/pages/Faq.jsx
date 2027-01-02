import { useMemo, useState } from "react";
import Button from "../components/Button.jsx";
import Icon from "../components/Icons.jsx";
import Reveal from "../components/Reveal.jsx";
import ChatPanel from "../assistant/ChatPanel.jsx";
import { SymbolHairline } from "../components/Logo.jsx";
import Testimonials from "../components/Testimonials.jsx";
import { topics, upworkRating } from "../data/assistant.js";
import { site } from "../data/site.js";
import { useSeo } from "../components/Seo.jsx";
import PageTitle, { Eyebrow, sectionHeading } from "../components/PageTitle.jsx";
import { Selected } from "../components/FigmaCursor.jsx";

// FAQ questions come from src/data/assistant.js (any topic with a `faq`),
// so the page and the assistant always say the same thing.
const GROUP_ORDER = ["Working together", "Services", "Tools & tech", "Pricing & timelines"];

function Stars({ value, className = "size-4" }) {
  return (
    <span className="flex gap-0.5 text-amber-400" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 24 24" className={`${className} ${n <= Math.round(value) ? "" : "opacity-25"}`} fill="currentColor" aria-hidden="true">
          <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}

// One question that opens and closes smoothly
function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className={`rounded-2xl border transition-colors duration-300 ${open ? "border-blue-500/50 bg-ink-900" : "border-ink-800 hover:border-ink-700"}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
      >
        <span className="text-base font-medium leading-[1.5] md:text-lg">{q}</span>
        <span className={`grid size-8 shrink-0 place-items-center rounded-full border border-ink-700 transition-all duration-500 ease-(--ease-premium) ${open ? "rotate-45 border-blue-500 bg-blue-600" : ""}`}>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div className={`grid transition-all duration-500 ease-(--ease-premium) ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <p className="px-5 pb-5 leading-[1.7] text-slate-300 md:px-6 md:pb-6">{a}</p>
        </div>
      </div>
    </div>
  );
}

// CTA banner buttons: never wrap, slightly smaller on phones so two fit side by side
// (under 360px the arrows hide and both buttons share the width equally)
const ctaBtn =
  "flex-1 whitespace-nowrap gap-1.5! pl-3! pr-3! text-[14px]! [&_svg]:hidden min-[360px]:flex-none min-[360px]:pl-4! min-[360px]:pr-3.5! min-[360px]:[&_svg]:block sm:gap-2! sm:pl-5! sm:pr-[18px]! sm:text-[15px]!";

export default function Faq() {
  useSeo({ title: "FAQ: Branding, Website & App Design", description: "Answers to common questions about working with PAVORA on a logo, brand, website or app, plus verified reviews from Upwork clients." });
  const groups = useMemo(() => {
    const map = {};
    topics.filter((t) => t.faq).forEach((t) => {
      (map[t.faq.group] ||= []).push({ id: t.id, ...t.faq });
    });
    return GROUP_ORDER.filter((g) => map[g]).map((g) => ({ name: g, items: map[g] }));
  }, []);

  const [group, setGroup] = useState(groups[0]?.name);
  const [openId, setOpenId] = useState(groups[0]?.items[0]?.id);
  const current = groups.find((g) => g.name === group) || groups[0];

  return (
    <>
      {/* Header */}
      <section className="mx-auto max-w-[1280px] px-5 pt-36 pb-12 md:px-10 md:pt-44">
        <PageTitle
          label="FAQ & Assistant"
          white="Questions answered."
          grey="Before we start."
          intro="Ask the assistant anything about services, tools, process or timelines, or browse the common questions below."
          typeIntro
        />
      </section>

      {/* Assistant + rating */}
      <section className="mx-auto grid max-w-[1280px] gap-6 px-5 md:px-10 lg:grid-cols-[1fr_380px]">
        <Reveal className="h-[600px] overflow-hidden rounded-3xl border border-ink-700 shadow-[0_30px_80px_-30px_rgba(37,99,235,0.45)]">
          <ChatPanel storageKey="pavora-assistant-faq" className="h-full" />
        </Reveal>

        {/* Phones: stacked · Tablet: side by side, same height · Desktop: column next to the chat */}
        <div className="grid gap-6 md:grid-cols-2 lg:flex lg:flex-col">
          <Reveal delay={100} className="flex flex-col gap-4 rounded-3xl bg-upwork p-5 min-[360px]:p-7">
            <span className="flex items-center gap-2 text-sm font-medium">
              <Icon name="upwork" className="size-5" /> Upwork client rating
            </span>
            <span className="flex items-end gap-3">
              <span className="font-display text-5xl leading-none font-semibold min-[360px]:text-6xl">{upworkRating.score}</span>
              <span className="pb-1">
                <Stars value={upworkRating.score} />
                <span className="mt-1 block text-sm whitespace-nowrap opacity-80">{upworkRating.count} verified reviews</span>
              </span>
            </span>
            <a href={site.links.upwork} target="_blank" rel="noreferrer" className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[13px] font-medium whitespace-nowrap text-upwork-dark min-[360px]:text-sm transition-all hover:bg-blue-100 active:scale-95">
              See all reviews on Upwork <Icon name="arrow-up-right" className="size-4" />
            </a>
          </Reveal>

          <Reveal delay={180} className="flex flex-col justify-center gap-3 glass-card rounded-3xl p-5 min-[360px]:p-7 lg:justify-start">
            <p className="font-display text-xl font-semibold">Prices & delivery times</p>
            <p className="leading-[1.6] text-slate-300">
              Every project is different, so Paul quotes each one personally. Send a short brief through the assistant and he’ll reply with a price and timeline.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Questions */}
      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="flex flex-col items-start gap-4">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className={sectionHeading}>
            Frequently asked{" "}
            <Selected label="You">
              <span className="text-slate-500">questions</span>
            </Selected>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
          <div className="flex gap-2 overflow-x-auto lg:flex-col">
            {groups.map((g) => (
              <button
                key={g.name}
                type="button"
                onClick={() => {
                  setGroup(g.name);
                  setOpenId(g.items[0]?.id);
                }}
                className={`flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-full px-5 py-3 text-left text-[15px] font-medium transition-all duration-300 lg:rounded-2xl ${
                  g.name === current?.name ? "bg-blue-600 text-white" : "border border-ink-800 text-slate-300 hover:border-ink-700 hover:text-white"
                }`}
              >
                {g.name}
                <span className="text-xs opacity-70">{g.items.length}</span>
              </button>
            ))}
          </div>

          <div key={current?.name} className="animate-fade-in flex flex-col gap-3">
            {current?.items.map((item) => (
              <FaqItem
                key={item.id}
                q={item.question}
                a={item.answer}
                open={openId === item.id}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews — same section as the Home page */}
      <Testimonials />

      {/* CTA */}
      <section className="mx-auto max-w-[1280px] px-5 pb-24 md:px-10 md:pb-32">
        <Reveal className="relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-6 min-[360px]:p-8 md:items-center md:gap-8 md:p-12 md:text-center lg:flex-row lg:justify-between lg:gap-6 lg:text-left">
          <div className="pointer-events-none absolute -right-6 -bottom-[22%] h-[75%] md:-right-10 md:-bottom-[30%] md:h-[125%]">
            <SymbolHairline className="h-full w-auto animate-float-slow" />
          </div>
          {/* Tablet: heading and buttons centred; desktop: side by side */}
          <h2 className="relative max-w-[560px] font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] md:text-[36px]">
            Still have a question? <span className="text-blue-200">Book a free call or send Paul a message.</span>
          </h2>
          {/* Buttons always side by side (a little more compact on phones) */}
          <div className="relative flex shrink-0 flex-nowrap gap-2.5 sm:gap-3 md:justify-center">
            <Button variant="light" href={site.links.calendly} icon="arrow-up-right" className={ctaBtn}>Book a call</Button>
            <Button variant="secondary" to="/contact" className={ctaBtn}>Get in touch</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
