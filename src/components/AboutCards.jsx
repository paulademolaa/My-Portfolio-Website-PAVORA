import { useEffect, useRef, useState } from "react";
import { clientInsights, site, stats } from "../data/site.js";
import { useInView } from "./Reveal.jsx";

// Returns how far an element has moved through the screen while scrolling:
// 0 when its top touches the bottom of the screen, 1 when its top reaches
// `endAt` (a fraction of the screen height, e.g. 0.35).
function useScrollProgress(endAt = 0.35) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const p = (vh - top) / (vh - vh * endAt);
      setProgress(Math.min(Math.max(p, 0), 1));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [endAt]);

  return [ref, progress];
}

/* ------------------------------------------------------------------
   1) Stat cards — start as a staircase, slide into a level row
------------------------------------------------------------------- */
function Count({ value, decimals = 0, suffix = "", start }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const begin = performance.now();
    let frame;
    const tick = (now) => {
      const p = Math.min((now - begin) / 1600, 1);
      setN(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);
  return (
    <>
      {n.toFixed(decimals)}
      {suffix}
    </>
  );
}

export function StatCards() {
  const [ref, progress] = useScrollProgress(0.4);
  const [countRef, visible] = useInView({ threshold: 0.3 });
  // phones, tablets and small laptops show 2 × 2; wide screens show one row of 4
  const isPhone = typeof window !== "undefined" && window.innerWidth < 1280;

  return (
    <div ref={ref}>
      <div ref={countRef} className="grid grid-cols-2 gap-4 md:gap-5 xl:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            // Each card starts lower than the one before and rises into line
            // (on phones and tablets only the right-hand column steps down, by less)
            style={{ transform: `translateY(${(1 - progress) * (isPhone ? (i % 2) * 32 : i * 56)}px)` }}
            className="group flex aspect-[5/4] cursor-default flex-col justify-between rounded-2xl border border-ink-800 bg-ink-900 gap-3 p-4 transition-colors duration-500 hover:border-ink-700 hover:bg-ink-800 max-[359px]:aspect-auto max-[359px]:min-h-[124px] min-[360px]:p-5 md:aspect-[16/8] md:p-7 xl:aspect-[4/3.4] xl:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-[13px] leading-[1.35] text-slate-400 min-[360px]:text-sm md:text-[15px] xl:text-sm">{stat.label}</span>
              <span className="flex shrink-0 gap-1 pt-1">
                {stats.map((_, d) => (
                  <span
                    key={d}
                    className={`size-1.5 rounded-[2px] transition-colors duration-500 ${
                      d <= i ? "bg-blue-500" : "bg-ink-700"
                    }`}
                  />
                ))}
              </span>
            </div>
            <p className="font-display text-[34px] leading-none font-bold min-[360px]:text-[44px] tracking-[-0.03em] transition-transform duration-500 ease-(--ease-premium) group-hover:-translate-y-1 md:text-[72px] xl:text-[64px]">
              <Count {...stat} start={visible} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   2) Tool tiles — spin a full turn in 3D on hover
------------------------------------------------------------------- */
export function ToolGrid({ tools }) {
  const [ref, visible] = useInView({ threshold: 0.2 });

  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {tools.map((tool, i) => (
        <div
          key={tool.name}
          className="tool-tile group"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(40px) scale(0.94)",
            transition: `opacity .9s var(--ease-premium) ${i * 80}ms, transform .9s var(--ease-premium) ${i * 80}ms`,
          }}
        >
          <div className="tool-tile-inner flex min-h-44 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-ink-800 bg-[radial-gradient(ellipse_at_center,#16213f_0%,#0d1631_55%,#080f25_100%)] px-2.5 py-5 text-center min-[360px]:h-44 min-[360px]:px-4 min-[360px]:py-0 transition-colors duration-500 group-hover:border-blue-500/40 md:h-52">
            {/* Logo — every logo sits in the same square so they line up */}
            <span className="grid size-14 shrink-0 place-items-center md:size-16">
              {tool.logo ? (
                <img
                  src={tool.logo}
                  alt=""
                  style={{ transform: `rotate(${tool.tilt ? 14 : 0}deg) scale(${tool.scale || 1})` }}
                  className="size-full object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                />
              ) : (
                <span className="font-display text-2xl font-bold text-blue-300">
                  {tool.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </span>
              )}
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-display text-[14px] leading-tight font-medium text-white min-[360px]:text-[15px] min-[360px]:whitespace-nowrap sm:text-lg">{tool.name}</span>
              <span className="text-[11px] leading-[1.4] text-slate-400 min-[360px]:text-xs min-[360px]:whitespace-nowrap sm:text-[13px]">{tool.caption}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------
   3) "How I work" cards — fly up one by one and land tilted
------------------------------------------------------------------- */
const cardStyles = [
  { bg: "from-blue-400 to-blue-800", rotate: -8, x: "0%", y: 40 },
  { bg: "from-blue-500 to-ink-900", rotate: 6, x: "24%", y: 90 },
  { bg: "from-blue-600 to-blue-800", rotate: -5, x: "48%", y: 30 },
  { bg: "from-blue-400 to-blue-600", rotate: 8, x: "72%", y: 110 },
];

function Card({ step, i }) {
  return (
    <div
      className={`flex aspect-square w-full flex-col justify-between rounded-[28px] bg-gradient-to-br p-6 shadow-[0_30px_80px_-20px_rgba(37,99,235,0.55)] ${cardStyles[i % 4].bg}`}
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-white/90 font-display text-sm font-bold text-ink-950">
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="font-display text-2xl font-medium">{step.title}</span>
      </div>
      <p className="text-lg leading-[1.4] font-medium">{step.text}</p>
    </div>
  );
}

export function ProcessCards({ steps, heading }) {
  // The section is tall; its inside stays pinned while you scroll through it
  const wrapRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame;
    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setProgress(Math.min(Math.max(-rect.top / total, 0), 1));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);


  return (
    <>
      {/* Desktop: pinned, scroll-driven */}
      <div ref={wrapRef} className="relative hidden h-[260vh] lg:block">
        <div className="sticky top-24 flex h-[calc(100vh-6rem)] flex-col">
          {/* The heading stays pinned while the cards fly in */}
          <div className="pt-6">{heading}</div>
          <div className="relative mx-auto w-full max-w-[1280px] flex-1">
            {steps.map((step, i) => {
              const s = cardStyles[i % 4];
              // each card gets its own slice of the scroll
              const local = Math.min(Math.max((progress - i * 0.2) / 0.3, 0), 1);
              const eased = 1 - Math.pow(1 - local, 3);
              return (
                <div
                  key={step.title}
                  className="absolute top-[10%] w-[280px] xl:w-[310px]"
                  style={{
                    left: s.x,
                    transform: `translateY(${(1 - eased) * 110 + s.y / 10}vh) rotate(${s.rotate + (1 - eased) * -24}deg)`,
                    opacity: local > 0 ? 1 : 0,
                  }}
                >
                  <Card step={step} i={i} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Phones & tablets: simple grid, cards tilt in as they appear */}
      <div className="lg:hidden">{heading}</div>
      {/* overflow-x-clip: the tilted cards must not make the page scroll sideways on phones */}
      <div className="-mx-5 mt-10 grid gap-5 overflow-x-clip px-5 py-4 sm:grid-cols-2 md:-mx-10 md:px-10 lg:hidden">
        {steps.map((step, i) => (
          <TiltIn key={step.title} rotate={cardStyles[i % 4].rotate / 2} delay={i * 80}>
            <Card step={step} i={i} />
          </TiltIn>
        ))}
      </div>
    </>
  );
}

function TiltIn({ children, rotate, delay }) {
  const [ref, visible] = useInView({ threshold: 0.25 });
  return (
    <div
      ref={ref}
      style={{
        transform: visible ? `rotate(${rotate}deg)` : `translateY(80px) rotate(${rotate * 4}deg)`,
        opacity: visible ? 1 : 0,
        transition: `transform 1s var(--ease-premium) ${delay}ms, opacity 1s var(--ease-premium) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------
   4) Client insights, laid out like Vesper's "Capabilities" list.
   Each row has a glowing blue line on top: the longer the line, the more
   clients endorsed that quality. Lines grow one after another when the
   list scrolls into view. (Numbers come from clientInsights in src/data/site.js)
------------------------------------------------------------------- */
export function ClientInsights() {
  const [ref, visible] = useInView({ threshold: 0.15 });
  const max = Math.max(...clientInsights.map((i) => i.count));

  return (
    <div ref={ref} className="flex flex-col gap-12 md:gap-14">
      <div className="grid items-end gap-6 lg:grid-cols-[1fr_360px] lg:gap-16">
        <div className="flex flex-col items-start gap-5">
          <span className="flex items-center gap-2.5 text-xs font-medium tracking-[0.14em] text-slate-400 uppercase">
            <span className="size-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
            Insights from completed jobs
          </span>
          <h2 className="font-display text-[40px] leading-[1.05] font-bold tracking-[-0.03em] md:text-[56px] lg:text-[64px]">
            What clients say <span className="text-slate-500">I’m like</span>
          </h2>
        </div>
        <div className="flex flex-col items-start gap-3">
          <p className="leading-[1.6] text-slate-400">The qualities clients endorsed most after working with me on Upwork.</p>
          <a
            href={site.links.upwork}
            target="_blank"
            rel="noreferrer"
            className="text-[15px] font-medium text-white underline-offset-4 transition-colors hover:text-blue-400 hover:underline"
          >
            See my Upwork profile ↗
          </a>
        </div>
      </div>

      <ul className="flex flex-col">
        {clientInsights.map((item, i) => (
          <li key={item.label} className="group relative border-t border-ink-800 py-6 md:py-7">
            {/* Glowing line: its length shows how many clients picked this quality */}
            <span
              aria-hidden="true"
              className="absolute -top-px left-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-blue-600 to-blue-400 shadow-[0_0_14px_rgba(59,130,246,0.85)] transition-transform duration-[1200ms] ease-(--ease-premium)"
              style={{
                width: `${(item.count / max) * 40}%`,
                transform: `scaleX(${visible ? 1 : 0})`,
                transitionDelay: `${i * 90}ms`,
              }}
            />
            <span className="flex items-center justify-between gap-6">
              <span className="flex items-baseline gap-4 md:gap-6">
                <span className="w-6 shrink-0 text-xs font-medium text-blue-400">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[22px] leading-[1.2] font-bold tracking-[-0.02em] transition-transform duration-500 ease-(--ease-premium) group-hover:translate-x-2 md:text-[32px]">
                  {item.label}
                </span>
              </span>
              <span className="shrink-0 text-sm text-slate-400">
                <span className="font-display text-2xl font-bold text-white md:text-[32px]">{item.count}</span>{" "}
                {item.count === 1 ? "client" : "clients"}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
