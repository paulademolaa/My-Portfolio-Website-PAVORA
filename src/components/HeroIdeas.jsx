import { useEffect, useRef, useState } from "react";

// "Click to drop an idea" on the home hero. Clicking (or tapping) any empty
// spot drops a small blue pin with a dotted ring spreading out from it and a
// numbered tag. Pins fade away after a few seconds. Put it inside the hero
// section (position: relative). Links and buttons keep working as normal.

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function HeroIdeas() {
  const wrap = useRef(null);
  const count = useRef(0);
  const [pins, setPins] = useState([]);

  useEffect(() => {
    const host = wrap.current?.parentElement;
    if (!host) return;
    const timers = new Set();
    const onClick = (e) => {
      if (e.target.closest("a, button, input, textarea, select, [role='button']")) return;
      const r = host.getBoundingClientRect();
      count.current += 1;
      const pin = { id: count.current, x: e.clientX - r.left, y: e.clientY - r.top };
      setPins((list) => [...list.slice(-5), pin]);
      const t = setTimeout(() => {
        setPins((list) => list.filter((p) => p.id !== pin.id));
        timers.delete(t);
      }, reduce() ? 2500 : 5200);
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
      {/* hint, top right on computers */}
      <p className="absolute top-[104px] right-10 hidden items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase lg:flex xl:right-20">
        <span className="grid size-3.5 place-items-center rounded-full border border-blue-500/60">
          <span className="size-1 rounded-full bg-blue-400" />
        </span>
        Move to explore, click to drop an idea
      </p>

      {pins.map((pin) => (
        <span key={pin.id} className="idea-pin absolute" style={{ left: pin.x, top: pin.y }}>
          <span className="idea-ring absolute top-1/2 left-1/2 size-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <span className="absolute top-1/2 left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.9)]" />
          <span className="absolute top-3 left-3 rounded-[5px] bg-[#DBEAFE] px-1.5 py-0.5 text-[11px] leading-none font-medium whitespace-nowrap text-ink-950">
            Idea {String(pin.id).padStart(2, "0")}
          </span>
        </span>
      ))}
    </div>
  );
}
