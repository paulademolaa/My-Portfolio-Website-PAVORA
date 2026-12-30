import { useEffect, useRef, useState } from "react";
import { SYMBOL_PATHS } from "./Logo.jsx";

// Small live cards shown next to each process step.
// Each card plays its little story step by step, holds the finished state,
// then starts again. It only runs while it is on screen.

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counts 0, 1, 2 ... last while the element is visible, holds, then loops.
export function useLoop(last, { tick = 700, hold = 2800 } = {}) {
  const ref = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduceMotion()) {
      setStep(last);
      return;
    }
    let timer;
    let current = 0;
    const run = () => {
      const wait = current >= last ? hold : current === 0 ? 450 : tick;
      timer = setTimeout(() => {
        current = current >= last ? 0 : current + 1;
        setStep(current);
        run();
      }, wait);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          current = 0;
          setStep(0);
          run();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [last, tick, hold]);

  return [ref, step];
}

const ease = "duration-700 ease-(--ease-premium)";

function Frame({ label, children, frameRef }) {
  return (
    <div
      ref={frameRef}
      className="relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#091231] p-5 md:min-h-[340px] md:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-medium tracking-[0.14em] text-slate-500 uppercase">{label}</span>
        {children[0]}
      </div>
      {children.slice(1)}
    </div>
  );
}

// A status pill that swaps from one word to another
function Status({ done, from, to }) {
  return (
    <span className="relative inline-grid h-7 items-center overflow-hidden rounded-full text-[12px] font-medium">
      <span
        className={`col-start-1 row-start-1 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-slate-400 transition-all ${ease} ${
          done ? "-translate-y-full opacity-0" : "opacity-100"
        }`}
      >
        <span className="size-1.5 animate-pulse rounded-full bg-slate-400" />
        {from}
      </span>
      <span
        className={`col-start-1 row-start-1 flex items-center gap-1.5 rounded-full border border-blue-500/40 bg-blue-600/20 px-3 py-1 text-blue-200 shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all ${ease} ${
          done ? "opacity-100" : "translate-y-full opacity-0"
        }`}
      >
        <Tick className="size-3.5 text-blue-300" />
        {to}
      </span>
    </span>
  );
}

function Tick({ className = "size-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12.5L9.5 17L19 7" />
    </svg>
  );
}

/* ---------------- 01 Brand: the logo draws, then colours and type ---------------- */
function BrandVisual() {
  const [ref, s] = useLoop(5);
  const swatches = [
    { c: "#080F25", n: "Navy", ring: true },
    { c: "#2563EB", n: "Blue" },
    { c: "#60A5FA", n: "Sky" },
    { c: "#DBEAFE", n: "Mist" },
  ];
  return (
    <Frame label="Brand kit" frameRef={ref}>
      <Status done={s >= 5} from="Concepts" to="Approved" />
      <div className="mt-6 grid flex-1 grid-cols-[auto_1fr] items-center gap-6 md:gap-8">
        <svg viewBox="-2 -2 136 164" className="h-[110px] w-auto overflow-visible md:h-[130px] lg:h-[170px]" aria-hidden="true">
          {SYMBOL_PATHS.map((d) => (
            <path
              key={d}
              d={d}
              pathLength="1000"
              stroke="#60A5FA"
              strokeWidth="1.5"
              fill="#2563EB"
              className="transition-all duration-[1400ms] ease-(--ease-premium)"
              style={{
                strokeDasharray: 1000,
                strokeDashoffset: s >= 1 ? 0 : 1000,
                fillOpacity: s >= 2 ? 1 : 0,
                filter: s >= 2 ? "drop-shadow(0 10px 24px rgba(37,99,235,0.45))" : "none",
              }}
            />
          ))}
        </svg>
        <div className={`flex flex-col gap-1 transition-all ${ease} ${s >= 3 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
          <span className="font-display text-[56px] leading-none font-semibold tracking-[-0.03em] md:text-[68px] lg:text-[88px]">Aa</span>
          <span className="text-[13px] text-slate-400">Space Grotesk, Inter</span>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-4 gap-2.5">
        {swatches.map((sw, i) => (
          <div
            key={sw.n}
            className={`flex flex-col gap-1.5 transition-all ${ease} ${s >= 4 ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-90 opacity-0"}`}
            style={{ transitionDelay: s >= 4 ? `${i * 90}ms` : "0ms" }}
          >
            <span className={`h-10 rounded-[10px] ${sw.ring ? "border border-white/15" : ""}`} style={{ background: sw.c }} />
            <span className="text-[11px] text-slate-500">{sw.n}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------------- 02 Design: wireframe fills in, then the prototype is clicked ---------------- */
function DesignVisual() {
  const [ref, s] = useLoop(6);
  const block = (on, filled) =>
    `transition-all ${ease} ${on ? filled : "border border-dashed border-white/20 bg-transparent"}`;
  return (
    <Frame label="Figma design" frameRef={ref}>
      <Status done={s >= 6} from="Wireframe" to="Prototype" />
      <div className="relative mt-5 flex flex-1 flex-col overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#060c22]">
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="ml-2 rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[10px] text-slate-500">yourbrand.com</span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <span className={`h-3 w-14 rounded-full ${block(s >= 1, "border border-transparent bg-blue-500")}`} />
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`h-2 w-8 rounded-full ${block(s >= 1, "border border-transparent bg-white/25")}`} />
              ))}
            </div>
          </div>
          <span className={`mt-2 h-4 w-[78%] rounded-full ${block(s >= 2, "border border-transparent bg-white/85")}`} />
          <span className={`h-4 w-[52%] rounded-full ${block(s >= 2, "border border-transparent bg-white/85")}`} />
          <span className={`h-2 w-[64%] rounded-full ${block(s >= 2, "border border-transparent bg-white/25")}`} />
          <span className={`relative mt-1 h-7 w-24 rounded-full ${block(s >= 3, "border border-transparent bg-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.5)]")}`}>
            <span
              className={`absolute inset-0 rounded-full border-2 border-blue-300 ${s >= 6 ? "animate-ping-once" : "opacity-0"}`}
            />
            {/* Cursor glides to the button and clicks */}
            <svg
              viewBox="0 0 24 24"
              className="absolute top-0 left-0 z-20 size-6 drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)] transition-transform duration-[1100ms] ease-(--ease-premium)"
              style={{ transform: s >= 5 ? (s >= 6 ? "translate(54px, 12px) scale(0.88)" : "translate(54px, 12px)") : "translate(200px, 96px)" }}
              aria-hidden="true"
            >
              <path d="M5 3L19 12L12.5 13.5L9.5 20L5 3Z" fill="#FFFFFF" stroke="#080F25" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="mt-2 grid min-h-12 flex-1 grid-cols-2 gap-2.5">
            {[0, 1].map((i) => (
              <span
                key={i}
                className={`h-full min-h-12 rounded-[10px] ${block(s >= 4, "border border-white/[0.06] bg-gradient-to-br from-blue-600/40 to-ink-800")}`}
                style={{ transitionDelay: s >= 4 ? `${i * 120}ms` : "0ms" }}
              />
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- 03 Build: progress fills, every screen passes, then it's live ---------------- */
const devices = [
  { name: "Phone", d: "M8 3H16C17.1 3 18 3.9 18 5V19C18 20.1 17.1 21 16 21H8C6.9 21 6 20.1 6 19V5C6 3.9 6.9 3 8 3ZM11 18H13" },
  { name: "Tablet", d: "M6 3H18C19.1 3 20 3.9 20 5V19C20 20.1 19.1 21 18 21H6C4.9 21 4 20.1 4 19V5C4 3.9 4.9 3 6 3ZM11 18H13" },
  { name: "Computer", d: "M4 5H20C20.6 5 21 5.4 21 6V16C21 16.6 20.6 17 20 17H4C3.4 17 3 16.6 3 16V6C3 5.4 3.4 5 4 5ZM9 21H15M12 17V21" },
];
const pages = ["Home", "About", "Services", "Contact"];
function BuildVisual() {
  const [ref, s] = useLoop(5);
  const pct = [0, 35, 65, 90, 100, 100][s];
  return (
    <Frame label="Website launch" frameRef={ref}>
      <Status done={s >= 5} from="In progress" to="Live" />
      <div className="mt-6 flex items-center gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.03] px-4 py-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5 text-blue-400" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12H21M12 3C14.5 5.5 15.5 8.5 15.5 12C15.5 15.5 14.5 18.5 12 21C9.5 18.5 8.5 15.5 8.5 12C8.5 8.5 9.5 5.5 12 3Z" />
        </svg>
        <span className="text-[14px] font-medium text-white">yourbrand.com</span>
        <span className="ml-auto text-[13px] text-slate-400 tabular-nums">{pct}%</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400 shadow-[0_0_14px_rgba(59,130,246,0.8)] transition-[width] duration-700 ease-(--ease-premium)"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {pages.map((page, i) => {
          const built = s >= i + 1;
          return (
            <span
              key={page}
              className={`flex items-center justify-between rounded-[10px] px-3 py-2 text-[12px] font-medium transition-all ${ease} ${
                built ? "border border-blue-500/30 bg-blue-600/10 text-blue-200" : "border border-dashed border-white/15 text-slate-500"
              }`}
            >
              {page}
              <span className={`transition-opacity ${ease} ${built ? "opacity-100" : "opacity-0"}`}>
                <Tick className="size-3.5 text-blue-300" />
              </span>
            </span>
          );
        })}
      </div>
      <ul className="mt-4 flex flex-1 flex-col justify-end">
        {devices.map((dev, i) => {
          const passed = s >= i + 2;
          return (
            <li key={dev.name} className="flex items-center gap-3 border-t border-white/[0.06] py-3 first:border-t-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-5 text-slate-400" aria-hidden="true">
                <path d={dev.d} />
              </svg>
              <span className="text-[14px] text-slate-300">{dev.name}</span>
              <span className={`ml-auto flex items-center gap-1.5 text-[12px] font-medium transition-colors ${ease} ${passed ? "text-blue-300" : "text-slate-500"}`}>
                {passed ? <Tick className="size-3.5" /> : <span className="size-1.5 animate-pulse rounded-full bg-slate-500" />}
                {passed ? "Tested" : "Testing"}
              </span>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

/* ---------------- 04 Pitch: slides fan out, each part gets approved ---------------- */
const deckParts = ["Story outline", "Slide design", "Mockups & charts", "Final deck"];
function PitchVisual() {
  const [ref, s] = useLoop(5);
  return (
    <Frame label="Pitch deck" frameRef={ref}>
      <Status done={s >= 5} from="In review" to="Ready" />
      <div className="relative mt-6 h-[92px]">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute top-0 left-1/2 h-[84px] w-[140px] overflow-hidden rounded-[10px] border border-white/10 bg-gradient-to-br from-ink-800 to-[#060c22] p-2.5 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-(--ease-premium)"
            style={{
              transform:
                s >= 1
                  ? `translateX(calc(-50% + ${(i - 1) * 92}px)) rotate(${(i - 1) * 6}deg)`
                  : `translateX(-50%) rotate(0deg)`,
              zIndex: i === 1 ? 2 : 1,
            }}
          >
            <span className="block h-2 w-10 rounded-full bg-blue-500" />
            <span className="mt-2 block h-1.5 w-20 rounded-full bg-white/40" />
            <span className="mt-1.5 block h-1.5 w-14 rounded-full bg-white/20" />
            <span className="mt-2.5 flex items-end gap-1">
              {[10, 16, 12, 22].map((h, j) => (
                <span key={j} className="w-2.5 rounded-sm bg-blue-500/60" style={{ height: h }} />
              ))}
            </span>
          </div>
        ))}
      </div>
      <ul className="mt-4 flex flex-1 flex-col justify-end">
        {deckParts.map((part, i) => {
          const ok = s >= i + 1;
          return (
            <li key={part} className="flex items-center gap-3 border-t border-white/[0.06] py-2.5 first:border-t-0">
              <span
                className={`grid size-5 place-items-center rounded-full border transition-all ${ease} ${
                  ok ? "border-blue-500 bg-blue-600 text-white" : "border-white/20 text-transparent"
                }`}
              >
                <Tick className="size-3" />
              </span>
              <span className={`text-[14px] transition-colors ${ease} ${ok ? "text-white" : "text-slate-400"}`}>{part}</span>
              <span className={`ml-auto text-[12px] font-medium transition-colors ${ease} ${ok ? "text-blue-300" : "text-slate-500"}`}>
                {ok ? "Approved" : "In review"}
              </span>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

const visuals = { brand: BrandVisual, design: DesignVisual, build: BuildVisual, pitch: PitchVisual };

export default function ProcessVisual({ name }) {
  const V = visuals[name];
  return V ? <V /> : null;
}
