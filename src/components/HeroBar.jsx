import { useEffect, useState } from "react";
import { site } from "../data/site.js";

// Bottom bar of the home hero:
//   left   a live studio clock whose digits roll like a counter
//   middle the services, lighting up one after another
//   right  "3 disciplines, 1 studio"

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const services = ["Brand identity", "UI/UX design", "Websites & apps", "Pitch decks"];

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

// One digit on a vertical strip of 0 to 9 that slides to the right number
function RollingDigit({ value }) {
  const n = Number(value) || 0;
  return (
    <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden align-top">
      <span
        className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-[650ms] ease-(--ease-premium)"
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

function Clock() {
  const [now, setNow] = useState(() => new Date());
  const [label, setLabel] = useState(0);

  useEffect(() => {
    let id;
    const tick = () => {
      setNow(new Date());
      id = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    id = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    const lab = setInterval(() => setLabel((v) => v + 1), 4000);
    return () => {
      clearTimeout(id);
      clearInterval(lab);
    };
  }, []);

  const [h, m, s] = timeParts(now, site.timeZone);
  const [yh, ym] = timeParts(now, undefined);
  const labels = [`${site.city}, Nigeria, studio time`, "West Africa Time, UTC+1"];
  if (`${yh}:${ym}` !== `${h}:${m}`) labels.push(`Your time is ${yh}:${ym}`);
  const text = labels[label % labels.length];

  const digits = (pair) => pair.split("").map((d, i) => <RollingDigit key={i} value={d} />);
  return (
    <div className="flex flex-col items-center gap-2 lg:items-start">
      <span key={text} className="hero-bar-label flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-slate-400 uppercase">
        <span className="size-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
        {text}
      </span>
      <span className="font-display text-[40px] leading-none font-semibold tracking-[-0.02em] text-white tabular-nums md:text-[46px]" aria-label={`${h}:${m} in ${site.city}`}>
        {digits(h)}
        <span className="mx-[0.06em] inline-block animate-pulse text-slate-500">:</span>
        {digits(m)}
        <span className="mx-[0.06em] inline-block animate-pulse text-slate-500">:</span>
        {digits(s)}
      </span>
    </div>
  );
}

function ServiceTicker() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (reduce()) return;
    const id = setInterval(() => setActive((v) => (v + 1) % services.length), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-7">
      {services.map((item, i) => (
        <li
          key={item}
          className={`flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-500 ${
            i === active ? "text-white" : "text-slate-600"
          }`}
        >
          <span className={`tabular-nums transition-colors duration-500 ${i === active ? "text-blue-400" : "text-slate-700"}`}>
            {String(i + 1).padStart(2, "0")}
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function HeroBar() {
  return (
    <div className="container-page relative mt-16 flex flex-col items-center gap-7 lg:mt-24 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-8">
      <Clock />
      <ServiceTicker />
      <div className="hidden flex-col items-end gap-1 text-right lg:flex">
        <span className="font-display text-[20px] leading-none font-semibold tracking-[-0.01em]">3 disciplines, 1 studio</span>
        <span className="text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase">One point of contact</span>
      </div>
    </div>
  );
}
