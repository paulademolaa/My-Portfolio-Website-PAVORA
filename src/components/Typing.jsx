import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView } from "./Reveal.jsx";

// Typing effects, as if someone is writing the page live.
// Both show the full text straight away for people who prefer less motion,
// and screen readers always get the full text.

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Caret({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`type-caret ml-[0.04em] inline-block h-[0.9em] w-[0.06em] min-w-[2px] translate-y-[0.1em] rounded-full bg-blue-400 ${className}`}
    />
  );
}

/* ------------------------------------------------------------------
   TypeWords: a word in a heading that types itself, waits, deletes and
   types the next one, on a loop.
     words  e.g. ["logo", "website", "pitch deck"]
------------------------------------------------------------------- */
export function TypeWords({ words, className = "text-[#60A5FA]" }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(words[0].length);
  const [phase, setPhase] = useState("hold"); // typing, hold, deleting

  useEffect(() => {
    if (reduce()) return;
    const word = words[i % words.length];
    let t;
    if (phase === "typing") {
      if (shown < word.length) t = setTimeout(() => setShown((n) => n + 1), 75);
      else t = setTimeout(() => setPhase("hold"), 50);
    } else if (phase === "hold") {
      t = setTimeout(() => setPhase("deleting"), 2000);
    } else {
      if (shown > 0) t = setTimeout(() => setShown((n) => n - 1), 38);
      else
        t = setTimeout(() => {
          setI((n) => (n + 1) % words.length);
          setPhase("typing");
        }, 260);
    }
    return () => clearTimeout(t);
  }, [phase, shown, i, words]);

  const word = words[i % words.length];
  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className={className}>
        {word.slice(0, shown)}
      </span>
      <Caret />
    </span>
  );
}

/* ------------------------------------------------------------------
   TypeLine: a paragraph that gets typed out when it scrolls into view,
   with a caret and a small "Paul typing…" cursor tag. Space for the full
   text is kept from the start, so nothing jumps.
------------------------------------------------------------------- */
export function TypeLine({ text, who = "Paul", speed = 16 }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);
  const [still] = useState(reduce);
  const caret = useRef(null);
  const [flip, setFlip] = useState(false); // near the right edge the tag points left

  useLayoutEffect(() => {
    const el = caret.current;
    if (!el) return;
    const right = el.getBoundingClientRect().right;
    const next = right + 120 > window.innerWidth;
    if (next !== flip) setFlip(next);
  }, [shown, flip]);

  useEffect(() => {
    if (!inView || still) return;
    let n = 0;
    let t;
    const step = () => {
      // type a couple of characters at a time, with a short pause after punctuation
      n = Math.min(text.length, n + 2);
      setShown(n);
      if (n >= text.length) {
        t = setTimeout(() => setDone(true), 1400);
        return;
      }
      const last = text[n - 1];
      t = setTimeout(step, /[.,]/.test(last) ? speed * 9 : speed * 2);
    };
    t = setTimeout(step, 350);
    return () => clearTimeout(t);
  }, [inView, still, text, speed]);

  if (still) return text;

  return (
    <span ref={ref} className="relative block">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, shown)}
        <span ref={caret} className={`relative transition-opacity duration-500 ${done || shown === 0 ? "opacity-0" : "opacity-100"}`}>
          <Caret className="h-[1.05em] w-[2px]" />
          <span
            className={`pointer-events-none absolute top-[1.3em] flex items-start whitespace-nowrap ${
              flip ? "right-0 flex-row-reverse" : "left-0"
            }`}
          >
            <svg viewBox="0 0 12 12" className={`size-2.5 text-blue-500 ${flip ? "-scale-x-100" : ""}`}>
              <path d="M1 1L11 5L6.5 6.5L5 11L1 1Z" fill="currentColor" />
            </svg>
            <span className={`mt-2 rounded-[5px] bg-blue-600 px-1.5 ${flip ? "-mr-0.5" : "-ml-0.5"} py-0.5 font-sans text-[11px] leading-none font-medium tracking-normal text-white not-italic`}>
              {who} typing…
            </span>
          </span>
        </span>
      </span>
    </span>
  );
}
