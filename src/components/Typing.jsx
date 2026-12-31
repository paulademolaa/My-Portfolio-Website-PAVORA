import { useEffect, useState } from "react";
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
   with the blue block caret. Space for the full text is kept from the
   start, so nothing jumps.
------------------------------------------------------------------- */
export function TypeLine({ text, speed = 16 }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);
  const [still] = useState(reduce);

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
        <span className={`transition-opacity duration-500 ${done || shown === 0 ? "opacity-0" : "opacity-100"}`}>
          <Caret className="w-[0.5em]" />
        </span>
      </span>
    </span>
  );
}
