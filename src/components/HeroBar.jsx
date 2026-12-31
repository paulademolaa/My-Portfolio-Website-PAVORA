import { useEffect, useState } from "react";
import { site } from "../data/site.js";

// Bottom bar of the home hero, in PAVORA's own style:
//   left   a glass chip with the live studio time
//   middle the four services on a line, with the PAVORA light moving
//          from one to the next (the same light as the footer logo)
//   right  "From logo to launch"

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const steps = ["Brand", "UI/UX", "Web", "Decks"];

function timeParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t)?.value ?? "00";
  return [get("hour"), get("minute"), get("second")];
}

// One digit that slides up to the next number
function RollingDigit({ value }) {
  const n = Number(value) || 0;
  return (
    <span className="relative inline-block h-[1em] w-[0.6em] overflow-hidden align-top">
      <span
        className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-[600ms] ease-(--ease-premium)"
        style={{ transform: `translateY(-${n * 10}%)` }}
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="block h-[1em] text-center leading-none">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

function TimeChip() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let id;
    const tick = () => {
      setNow(new Date());
      id = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    id = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    return () => clearTimeout(id);
  }, []);
  const [h, m, s] = timeParts(now, site.timeZone);
  const digits = (pair) => pair.split("").map((d, i) => <RollingDigit key={i} value={d} />);
  return (
    <div
      className="flex shrink-0 items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.03] py-2 pr-4 pl-3 whitespace-nowrap backdrop-blur-md"
      aria-label={`${h}:${m} in ${site.city}`}
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-500 opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-blue-500" />
      </span>
      <span className="text-[13px] text-slate-400">{site.city}</span>
      <span className="font-display text-[17px] leading-none font-semibold whitespace-nowrap text-white tabular-nums" aria-hidden="true">
        {digits(h)}
        <span className="mx-px text-slate-500">:</span>
        {digits(m)}
        <span className="mx-px text-slate-500">:</span>
        <span className="text-blue-300">{digits(s)}</span>
      </span>
      <span className="text-[12px] font-medium text-slate-500">WAT</span>
    </div>
  );
}

function LightPath() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (reduce()) return;
    const id = setInterval(() => setActive((v) => (v + 1) % steps.length), 1600);
    return () => clearInterval(id);
  }, []);
  const at = (i) => (i / (steps.length - 1)) * 100;
  return (
    <div className="relative w-full max-w-[420px] px-3 pt-1 pb-7 lg:w-[340px] xl:w-[440px] xl:max-w-[440px]">
      <div className="relative h-px bg-white/[0.1]">
        {/* the light, moving to the next service */}
        <span
          className="absolute top-1/2 h-[3px] w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_14px_rgba(96,165,250,0.9)] transition-[left] duration-[1400ms] ease-(--ease-premium)"
          style={{ left: `${at(active)}%` }}
        />
        {steps.map((label, i) => (
          <span key={label} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${at(i)}%` }}>
            <span
              className={`block size-2.5 rounded-full border transition-all duration-500 ${
                i === active
                  ? "scale-125 border-blue-400 bg-blue-500 shadow-[0_0_14px_rgba(59,130,246,0.9)]"
                  : "border-white/25 bg-ink-950"
              }`}
            />
            <span
              className={`absolute top-4 left-1/2 -translate-x-1/2 text-[12px] font-medium whitespace-nowrap transition-colors duration-500 ${
                i === active ? "text-white" : "text-slate-500"
              }`}
            >
              {label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HeroBar() {
  return (
    <div className="container-page relative mt-16 flex flex-col items-center gap-8 lg:mt-24 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8">
      <div className="lg:justify-self-start">
        <TimeChip />
      </div>
      <LightPath />
      <div className="hidden flex-col items-end gap-1 text-right lg:flex">
        <span className="font-display text-[20px] leading-none font-semibold tracking-[-0.01em]">From logo to launch</span>
        <span className="text-[12px] font-medium text-slate-500">Design, Build and Visibility</span>
      </div>
    </div>
  );
}
