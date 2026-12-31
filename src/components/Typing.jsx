import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView } from "./Reveal.jsx";

// Typing effects, as if someone is writing the page live.
// Both show the full text straight away for people who prefer less motion,
// and screen readers always get the full text.

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Code-editor style block caret in PAVORA blue
function Caret({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`type-caret ml-[0.06em] inline-block h-[0.95em] w-[0.42em] translate-y-[0.12em] rounded-[2px] bg-blue-500/80 ${className}`}
    />
  );
}

// Figma-style mouse cursor that sits at the caret while the text types,
// as if Paul is writing it. Near the right edge of the screen it flips so
// its tag points left and never runs off the page.
function TypingCursor({ caretRef, deps, show = true }) {
  const [flip, setFlip] = useState(false);
  useLayoutEffect(() => {
    const el = caretRef.current;
    if (!el) return;
    const next = el.getBoundingClientRect().right + 90 > window.innerWidth;
    if (next !== flip) setFlip(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, flip]);
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-[88%] z-10 flex items-start font-sans text-[11px] leading-none font-medium tracking-normal whitespace-nowrap normal-case not-italic transition-opacity duration-300 ${
        show ? "opacity-100" : "opacity-0"
      } ${
        flip ? "right-[35%] flex-row-reverse" : "left-[55%]"
      }`}
    >
      <svg viewBox="0 0 12 12" className={`size-3 shrink-0 text-blue-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] ${flip ? "-scale-x-100" : ""}`}>
        <path d="M1 1L11 5L6.5 6.5L5 11L1 1Z" fill="currentColor" />
      </svg>
      <span className={`mt-2.5 rounded-[5px] bg-blue-600 px-1.5 py-[3px] text-white shadow-[0_4px_12px_rgba(0,0,0,0.35)] ${flip ? "-mr-0.5" : "-ml-0.5"}`}>
        Paul
      </span>
    </span>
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

  const caret = useRef(null);
  const word = words[i % words.length];
  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className={className}>
        {word.slice(0, shown)}
      </span>
      <span ref={caret} className="relative">
        <Caret />
        {!reduce() && <TypingCursor caretRef={caret} deps={[shown, i]} show={phase !== "hold"} />}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------
   TypeLine: a paragraph that gets typed out when it scrolls into view,
   with the blue block caret and Paul's cursor. Space for the full text is kept from the
   start, so nothing jumps.
------------------------------------------------------------------- */
export function TypeLine({ text, speed = 16 }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);
  const [still] = useState(reduce);
  const caret = useRef(null);

  useEffect(() => {
    if (!inView || still) return;
    let n = 0;
    let t;
    const step = () => {
      // a couple of characters at a time, with a short pause after punctuation
      n = Math.min(text.length, n + 2);
      setShown(n);
      if (n >= text.length) {
        t = setTimeout(() => setDone(true), 1600);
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
          <Caret className="w-[0.5em]" />
          <TypingCursor caretRef={caret} deps={[shown]} />
        </span>
      </span>
    </span>
  );
}
