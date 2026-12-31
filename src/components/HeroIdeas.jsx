import { useEffect, useRef, useState } from "react";

// Click (or tap) an empty spot in the home hero to draw a Figma frame there:
// it grows out from the click with corner handles, a frame name and its size,
// then fades away. Put it inside the hero section (position: relative).
// Links and buttons keep working as normal.

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Frame({ frame }) {
  const [grown, setGrown] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setGrown(true)));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <span className="hero-frame absolute" style={{ left: frame.x, top: frame.y }}>
      <span
        className="absolute top-0 left-0 border border-blue-500 bg-blue-500/[0.06] transition-[width,height] duration-[700ms] ease-(--ease-premium)"
        style={{ width: grown ? frame.w : 0, height: grown ? frame.h : 0 }}
      >
        {["-top-[4px] -left-[4px]", "-top-[4px] -right-[4px]", "-bottom-[4px] -left-[4px]", "-bottom-[4px] -right-[4px]"].map((pos) => (
          <span key={pos} className={`absolute size-[7px] border border-blue-500 bg-white ${pos}`} />
        ))}
        <span className="absolute bottom-full left-0 mb-1.5 text-[11px] font-medium whitespace-nowrap text-blue-300">
          Frame {String(frame.id).padStart(2, "0")}
        </span>
        <span
          className={`absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-[4px] bg-blue-600 px-1.5 py-0.5 text-[11px] leading-none font-medium whitespace-nowrap text-white tabular-nums transition-opacity duration-300 ${
            grown ? "opacity-100 delay-500" : "opacity-0"
          }`}
        >
          {frame.w} × {frame.h}
        </span>
      </span>
    </span>
  );
}

export default function HeroIdeas() {
  const wrap = useRef(null);
  const count = useRef(0);
  const [frames, setFrames] = useState([]);

  useEffect(() => {
    const host = wrap.current?.parentElement;
    if (!host) return;
    const timers = new Set();
    const onClick = (e) => {
      if (e.target.closest("a, button, input, textarea, select, [role='button']")) return;
      const r = host.getBoundingClientRect();
      count.current += 1;
      const small = r.width < 640;
      const w = Math.round((small ? 96 : 140) + Math.random() * (small ? 60 : 110));
      const h = Math.round(w * (0.55 + Math.random() * 0.25));
      // keep the frame inside the hero
      const x = Math.min(e.clientX - r.left, r.width - w - 16);
      const y = Math.min(e.clientY - r.top, r.height - h - 30);
      const frame = { id: count.current, x, y, w, h };
      setFrames((list) => [...list.slice(-4), frame]);
      const t = setTimeout(() => {
        setFrames((list) => list.filter((f) => f.id !== frame.id));
        timers.delete(t);
      }, reduce() ? 2500 : 4600);
      timers.add(t);
    };
    host.addEventListener("click", onClick);
    return () => {
      host.removeEventListener("click", onClick);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[15] overflow-hidden">
      <p className="absolute top-[104px] right-10 hidden items-center gap-2 text-[12px] font-medium text-slate-500 lg:flex xl:right-20">
        <svg viewBox="0 0 16 16" className="size-3.5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M4 1v14M12 1v14M1 4h14M1 12h14" />
        </svg>
        Click anywhere to draw a frame
      </p>
      {frames.map((frame) => (
        <Frame key={frame.id} frame={frame} />
      ))}
    </div>
  );
}
