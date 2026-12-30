import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView } from "./Reveal.jsx";

// Figma-style multiplayer cursors used around the site: a small arrow with a
// name tag. Everything here is decoration only: it never takes taps or clicks,
// and it is hidden for people who prefer less motion.

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const tones = {
  blue: { arrow: "text-blue-500", tag: "bg-blue-600 text-white" },
  sky: { arrow: "text-[#60A5FA]", tag: "bg-[#60A5FA] text-ink-950" },
  pale: { arrow: "text-[#DBEAFE]", tag: "bg-[#DBEAFE] text-ink-950" },
};

/* Arrow + name tag */
export function CursorTag({ label, tone = "blue", className = "", style }) {
  const t = tones[tone] || tones.blue;
  return (
    <span className={`pointer-events-none flex items-start ${className}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 12 12" className={`size-3 shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] ${t.arrow}`}>
        <path d="M1 1L11 5L6.5 6.5L5 11L1 1Z" fill="currentColor" />
      </svg>
      {label && (
        <span className={`mt-2.5 -ml-0.5 rounded-[5px] px-1.5 py-0.5 text-[11px] leading-none font-medium whitespace-nowrap shadow-[0_4px_12px_rgba(0,0,0,0.35)] ${t.tag}`}>
          {label}
        </span>
      )}
    </span>
  );
}

/* A ring that grows out of a click point */
function Ripple({ show, tone = "blue" }) {
  return (
    <span
      className={`pointer-events-none absolute -top-3 -left-3 size-6 rounded-full border-2 ${
        tone === "pale" ? "border-[#DBEAFE]" : "border-blue-400"
      } ${show ? "animate-ping-once" : "opacity-0"}`}
    />
  );
}

/* ------------------------------------------------------------------
   TapCursor: put it inside something with position: relative.
   When it scrolls into view a cursor glides in, taps the spot, shows its
   tag for a moment, then leaves. Plays once.
     x, y   where it taps, in % of the parent (default the middle)
------------------------------------------------------------------- */
export function TapCursor({ label, tone = "blue", x = 50, y = 50, delay = 0, threshold = 0.6 }) {
  const [ref, inView] = useInView({ threshold });
  const [phase, setPhase] = useState(0); // 0 waiting, 1 gliding in, 2 tap, 3 gone

  useEffect(() => {
    if (!inView || reduce()) return;
    const t = [
      setTimeout(() => setPhase(1), delay),
      setTimeout(() => setPhase(2), delay + 900),
      setTimeout(() => setPhase(3), delay + 2600),
    ];
    return () => t.forEach(clearTimeout);
  }, [inView, delay]);

  return (
    <span ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 motion-reduce:hidden">
      <span
        className="absolute transition-all duration-[900ms] ease-(--ease-premium)"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          opacity: phase === 1 || phase === 2 ? 1 : 0,
          transform: phase === 0 ? "translate(56px, 44px)" : phase === 3 ? "translate(30px, 26px)" : "translate(0, 0)",
        }}
      >
        <Ripple show={phase === 2} tone={tone} />
        <span className={`block transition-transform duration-200 ${phase === 2 ? "scale-90" : ""}`}>
          <CursorTag label={label} tone={tone} />
        </span>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------
   Selected: wraps the grey words of a heading. When the heading scrolls
   into view, a cursor glides in and draws a Figma selection box round the
   words, with corner handles and the real size of the box. Plays once.
------------------------------------------------------------------- */
export function Selected({ children, label = "Paul" }) {
  const [ref, inView] = useInView({ threshold: 0.7 });
  const box = useRef(null);
  const [phase, setPhase] = useState(0); // 0 waiting, 1 cursor in, 2 selected, 3 fading
  const [size, setSize] = useState("");
  const [flip, setFlip] = useState(false); // near the right edge: cursor comes from the left corner

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    setSize(`${Math.round(el.offsetWidth)} × ${Math.round(el.offsetHeight)}`);
    setFlip(el.getBoundingClientRect().right > window.innerWidth - 150);
  }, [phase]);

  useEffect(() => {
    if (!inView || reduce()) return;
    const t = [
      setTimeout(() => setPhase(1), 350),
      setTimeout(() => setPhase(2), 1150),
      setTimeout(() => setPhase(3), 3900),
    ];
    return () => t.forEach(clearTimeout);
  }, [inView]);

  const on = phase === 2;
  return (
    <span ref={ref} className="relative inline-block">
      <span ref={box}>{children}</span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
        {/* the selection box */}
        <span
          className={`absolute -inset-x-2 -inset-y-0.5 border border-blue-500 transition-all duration-500 ease-(--ease-premium) ${
            on ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
          }`}
        >
          {["-top-[4px] -left-[4px]", "-top-[4px] -right-[4px]", "-bottom-[4px] -left-[4px]", "-bottom-[4px] -right-[4px]"].map((pos) => (
            <span key={pos} className={`absolute size-[7px] border border-blue-500 bg-white ${pos}`} />
          ))}
          <span className="absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-[4px] bg-blue-600 px-1.5 py-0.5 font-sans text-[11px] leading-none font-medium tracking-normal whitespace-nowrap text-white tabular-nums">
            {size}
          </span>
        </span>
        {/* the cursor that makes the selection */}
        <span
          className={`absolute top-full transition-all duration-[800ms] ease-(--ease-premium) ${flip ? "left-0" : "left-full"}`}
          style={{
            opacity: phase === 1 || phase === 2 ? 1 : 0,
            transform:
              phase === 0
                ? `translate(${flip ? 40 : 60}px, 46px)`
                : phase === 3
                  ? `translate(${flip ? 24 : 36}px, 28px)`
                  : flip
                    ? "translate(-2px, 14px)"
                    : "translate(2px, -4px)",
          }}
        >
          <span className="block font-sans text-base tracking-normal">
            <CursorTag label={label} tone="blue" />
          </span>
        </span>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------
   HeroCursors: a live Figma file feel on the home hero.
   "Paul" and "Client" drift around the heading. "You" glides to the
   Explore the Work button (marked data-hero-cta) and clicks it, on a loop.
   Put it inside the hero section (position: relative).
------------------------------------------------------------------- */
export function HeroCursors() {
  const wrap = useRef(null);
  const [you, setYou] = useState({ x: 0, y: 0, show: false, down: false, jump: true });

  useEffect(() => {
    if (reduce()) return;
    const el = wrap.current;
    if (!el) return;
    let timers = [];
    let running = false;

    const spot = () => {
      const host = el.getBoundingClientRect();
      const cta = el.parentElement?.querySelector("[data-hero-cta]");
      const r = cta?.getBoundingClientRect();
      const rest = { x: host.width * (host.width < 640 ? 0.8 : 0.72), y: host.height * 0.88 };
      const target = r ? { x: r.left - host.left + r.width * 0.72, y: r.top - host.top + r.height * 0.62 } : rest;
      return { rest, target };
    };

    const cycle = () => {
      const { rest, target } = spot();
      // jump (no glide) to the resting spot while hidden, then fade in there
      setYou({ ...rest, show: false, down: false, jump: true });
      timers = [
        setTimeout(() => setYou({ ...rest, show: true, down: false }), 200),
        setTimeout(() => setYou({ ...target, show: true, down: false }), 700),
        setTimeout(() => setYou({ ...target, show: true, down: true }), 2000),
        setTimeout(() => setYou({ ...target, show: true, down: false }), 2350),
        setTimeout(() => setYou({ ...rest, show: true, down: false }), 3600),
        setTimeout(() => setYou({ ...rest, show: false, down: false }), 4700),
        setTimeout(cycle, 7500),
      ];
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        timers.push(setTimeout(cycle, 1800));
      } else if (!entry.isIntersecting && running) {
        running = false;
        timers.forEach(clearTimeout);
        timers = [];
        setYou((v) => ({ ...v, show: false }));
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden motion-reduce:hidden">
      <CursorTag label="Paul" tone="blue" className="hero-drift-a absolute top-[47%] left-[72%] hidden sm:flex" />
      <CursorTag label="Client" tone="sky" className="hero-drift-b absolute top-[80%] left-[2%] sm:top-[66%] sm:left-[20%]" />
      <span
        className={`absolute top-0 left-0 ease-(--ease-premium) ${you.jump ? "" : "transition-[transform,opacity] duration-[1100ms]"}`}
        style={{ transform: `translate(${you.x}px, ${you.y}px)`, opacity: you.show ? 1 : 0 }}
      >
        <Ripple show={you.down} tone="pale" />
        <span className={`block transition-transform duration-200 ${you.down ? "scale-90" : ""}`}>
          <CursorTag label="You" tone="pale" />
        </span>
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------
   TapRipples: on phones and tablets, every tap sends out a soft blue ring
   (the mouse cursor already does this on computers).
------------------------------------------------------------------- */
export function TapRipples() {
  useEffect(() => {
    if (reduce()) return;
    const onDown = (e) => {
      if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
      const ring = document.createElement("span");
      ring.className = "cursor-pulse tap-pulse";
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      document.body.appendChild(ring);
      ring.addEventListener("animationend", () => ring.remove());
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);
  return null;
}
