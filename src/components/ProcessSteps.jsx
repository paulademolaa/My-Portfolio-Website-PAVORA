import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import ProcessVisual from "./ProcessVisuals.jsx";
import { Eyebrow, sectionHeading } from "./PageTitle.jsx";
import { phases, processSteps, workingTogether } from "../data/content.js";
import { Selected } from "./FigmaCursor.jsx";

const pad = (n) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------
   Step tracker: stays on screen through the steps and lights the one
   you are reading. Tap a step to jump to it.
------------------------------------------------------------------- */
function Tracker({ active, onPick }) {
  const fill = processSteps.length > 1 ? (active / (processSteps.length - 1)) * 100 : 0;
  return (
    <div className="sticky top-[84px] z-30 mx-auto w-fit md:top-[96px]">
      <div className="relative flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0a1330]/85 p-1.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:gap-2">
        {/* line that links the steps and fills as you go */}
        <span className="pointer-events-none absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-white/[0.08]">
          <span
            className="block h-full bg-gradient-to-r from-blue-600 to-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.9)] transition-[width] duration-700 ease-(--ease-premium)"
            style={{ width: `${fill}%` }}
          />
        </span>
        {processSteps.map((step, i) => {
          const state = i === active ? "now" : i < active ? "done" : "next";
          return (
            <button
              key={step.short}
              type="button"
              onClick={() => onPick(i)}
              aria-current={state === "now" ? "step" : undefined}
              className={`relative flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-medium transition-all duration-500 ease-(--ease-premium) sm:px-4 sm:text-[14px] ${
                state === "now"
                  ? "bg-blue-600 text-white shadow-[0_0_24px_rgba(37,99,235,0.6)]"
                  : state === "done"
                    ? "bg-[#0d1838] text-blue-300"
                    : "bg-[#0a1330] text-slate-500 hover:text-slate-300"
              }`}
            >
              <span className="tabular-nums opacity-70">{pad(i + 1)}</span>
              <span>{step.short}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepList({ title, items, accent = false }) {
  return (
    <div>
      <p className={`text-[12px] font-medium tracking-[0.14em] uppercase ${accent ? "text-blue-400" : "text-slate-500"}`}>
        {title}
      </p>
      <ul className="mt-3">
        {items.map((item) => (
          <li key={item} className="border-t border-white/[0.08] py-3 text-[15px] leading-[1.5] text-slate-300">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepCard({ step, i, cardRef }) {
  return (
    <article
      ref={cardRef}
      id={`step-${i + 1}`}
      className="glass-card scroll-mt-44 grid gap-8 rounded-[28px] p-6 md:p-10 lg:grid-cols-2 lg:gap-12"
    >
      <div>
        <span className="text-[15px] leading-none font-medium text-blue-400 tabular-nums">Step {pad(i + 1)}</span>
        <h3 className="mt-5 font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] md:text-[40px]">
          {step.title}
        </h3>
        <p className="mt-4 text-[16px] leading-[1.6] text-slate-400">{step.text}</p>
        <p className="mt-6 font-display text-[18px] leading-[1.45] font-medium text-white/90 md:text-[20px]">
          &ldquo;{step.quote}&rdquo;
        </p>
      </div>

      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <ProcessVisual name={step.visual} />
      </div>

      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
        <StepList title="From you" items={step.fromYou} />
        <StepList title="You get" items={step.youGet} accent />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------
   Full process: tracker + one card per step (Services page)
------------------------------------------------------------------- */
export default function ProcessSteps() {
  const [active, setActive] = useState(0);
  const cards = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    cards.current.forEach((el, i) => {
      if (!el) return;
      el.dataset.index = i;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const pick = (i) => cards.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div id="process" className="scroll-mt-28">
      <Reveal className="flex flex-col items-center gap-4 text-center">
        <Eyebrow>Process</Eyebrow>
        <h2 className={sectionHeading}>
          How it{" "}
          <Selected>
            <span className="text-slate-500">works</span>
          </Selected>
        </h2>
        <p className="mx-auto max-w-[540px] leading-[1.6] text-slate-400">
          Every project follows the same four steps, so you always know where things stand. Start with the logo and
          stop after any step.
        </p>
      </Reveal>

      <div className="relative mt-10 md:mt-14">
        <Tracker active={active} onPick={pick} />
        <div className="mt-8 flex flex-col gap-6 md:mt-10 md:gap-8">
          {processSteps.map((step, i) => (
            <Reveal key={step.short} delay={60} focus>
              <StepCard step={step} i={i} cardRef={(el) => (cards.current[i] = el)} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   What working together feels like (Services page)
------------------------------------------------------------------- */
export function WorkingTogether() {
  return (
    <div>
      <Reveal className="flex flex-col items-start gap-4">
        <Eyebrow>Working together</Eyebrow>
        <h2 className={sectionHeading}>
          What it feels like{" "}
          <Selected label="Client">
            <span className="text-slate-500">on your side</span>
          </Selected>
        </h2>
      </Reveal>
      <div className="focus-group mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {workingTogether.map((item, i) => (
          <Reveal key={item.title} delay={i * 90} focus className="border-t border-white/[0.1] pt-6 pb-8">
            <div className="focus-item">
            <span className="text-[15px] leading-none font-medium text-blue-400 tabular-nums">{pad(i + 1)}</span>
            <h3 className="mt-5 font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.02em]">{item.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-400">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Short version for the Home page: four steps on a line, with a light
   running between them. Each step links to its full card on Services.
------------------------------------------------------------------- */
export function ProcessStrip() {
  return (
    <ol className="focus-group grid gap-y-9 lg:grid-cols-4 lg:gap-x-8">
      {processSteps.map((step, i) => {
        const last = i === processSteps.length - 1;
        return (
          <Reveal as="li" key={step.short} delay={i * 90} className="relative">
            {!last && (
              <span
                aria-hidden="true"
                className="absolute top-[52px] bottom-[-30px] left-[22px] w-px overflow-hidden bg-white/[0.1] lg:top-[22px] lg:right-[-26px] lg:bottom-auto lg:left-[58px] lg:h-px lg:w-auto"
              >
                <span className="strip-light-y absolute inset-x-0 h-[40%] bg-gradient-to-b from-transparent via-blue-400 to-transparent lg:hidden" style={{ animationDelay: `${i * 0.6}s` }} />
                <span className="strip-light-x absolute inset-y-0 hidden w-[40%] bg-gradient-to-r from-transparent via-blue-400 to-transparent lg:block" style={{ animationDelay: `${i * 0.6}s` }} />
              </span>
            )}
            <Link to={`/services#step-${i + 1}`} className="focus-item group flex gap-5 lg:flex-col lg:gap-0">
              <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-blue-500/40 bg-[#0a1330] text-[14px] font-medium text-blue-300 tabular-nums shadow-[0_0_20px_rgba(37,99,235,0.25)] transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                {pad(i + 1)}
              </span>
              <span className="flex flex-col lg:mt-6">
                <span className="font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-blue-300">
                  {step.short}
                </span>
                <span className="mt-2 max-w-[300px] text-[15px] leading-[1.6] text-slate-400">{phases[i]?.text}</span>
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ol>
  );
}
