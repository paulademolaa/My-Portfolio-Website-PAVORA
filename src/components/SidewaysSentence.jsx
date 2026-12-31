import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Symbol } from "./Logo.jsx";

// A giant sentence that slides sideways while you scroll down. The page
// holds still (the section sticks) and the words move left. Each word's
// letters drop into place when the word comes on screen, the service words
// get a tag underneath, and app icons and hand-drawn marks float around.
// People who prefer less motion get the sentence as normal wrapped text.

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// colour: white, blue, sky or pale. tag: shown under the word.
const words = [
  { t: "We" },
  {
    t: "design",
    c: "blue",
    doodle: "arrow",
    tag: { n: "01", label: "Design", text: "Logos, UI/UX and pitch decks people remember.", tone: "blue" },
  },
  { t: "it," },
  {
    t: "build",
    c: "sky",
    doodle: "squiggle",
    tag: { n: "02", label: "Build", text: "Websites, web apps, care and security.", tone: "sky" },
  },
  { t: "it" },
  { t: "and" },
  { t: "make" },
  { t: "sure" },
  { t: "people" },
  {
    t: "see",
    c: "pale",
    doodle: "circle",
    tag: { n: "03", label: "Visibility", text: "Brand strategy, flyers and ads that get you seen.", tone: "pale" },
  },
  { t: "it." },
];

const colours = {
  white: "text-white",
  blue: "text-blue-500",
  sky: "text-[#60A5FA]",
  pale: "text-[#DBEAFE] [text-shadow:0_0_40px_rgba(96,165,250,0.45)]",
};
const tagTones = {
  blue: "bg-blue-600 text-white",
  sky: "bg-[#60A5FA] text-ink-950",
  pale: "bg-[#DBEAFE] text-ink-950",
};

// Icons that float above and below the line (left/top in em of the big text)
const stickers = [
  { img: "/images/figma.webp", left: 1.2, top: -0.95, tilt: -10, delay: 0 },
  { pavora: true, left: 7.4, top: -1.3, tilt: 8, delay: 0.6 },
  { img: "/images/vscode.webp", left: 13.2, top: -0.95, tilt: -6, delay: 1.1 },
  { img: "/images/illustrator.webp", left: 18.8, top: -1.3, tilt: 10, delay: 0.3 },
  { img: "/images/photoshop.webp", left: 25.6, top: -1.0, tilt: -8, delay: 0.8 },
];

function Doodle({ kind, on }) {
  const draw = {
    strokeDasharray: 400,
    strokeDashoffset: on ? 0 : 400,
    transition: "stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1) 0.35s",
  };
  if (kind === "arrow")
    return (
      <svg viewBox="0 0 160 90" className="pointer-events-none absolute -top-[0.62em] -left-[0.9em] h-[0.5em] w-auto overflow-visible text-slate-400" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
        <path d="M6 8C30 60 80 78 140 70" style={draw} />
        <path d="M122 54L142 70L120 84" style={draw} />
      </svg>
    );
  if (kind === "squiggle")
    return (
      <svg viewBox="0 0 220 40" className="pointer-events-none absolute -top-[0.38em] left-[0.1em] h-[0.2em] w-auto overflow-visible text-[#60A5FA]" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
        <path d="M4 26C26 4 40 4 52 22S82 40 96 20 128 2 142 20 170 38 186 18 210 8 216 14" style={draw} />
      </svg>
    );
  return (
    <svg viewBox="0 0 300 160" className="pointer-events-none absolute -top-[0.12em] -left-[0.28em] h-[1.25em] w-[calc(100%+0.56em)] overflow-visible text-blue-400" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M150 12C70 8 10 40 14 84s88 66 162 62 116-34 110-76S218 6 120 18" style={{ ...draw, strokeDasharray: 900, strokeDashoffset: on ? 0 : 900 }} />
    </svg>
  );
}

function Word({ word, still }) {
  const ref = useRef(null);
  const [on, setOn] = useState(still);

  useEffect(() => {
    if (still) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px -10% 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [still]);

  return (
    <span ref={ref} className={`relative inline-block ${colours[word.c || "white"]}`}>
      {word.t.split("").map((ch, k) => (
        <span
          key={k}
          className="inline-block transition-[transform,opacity] duration-[900ms] ease-(--ease-premium)"
          style={{
            transform: on ? "none" : `translateY(-0.55em) rotate(${k % 2 ? 10 : -12}deg)`,
            opacity: on ? 1 : 0,
            transitionDelay: on ? `${k * 45}ms` : "0ms",
          }}
        >
          {ch}
        </span>
      ))}
      {word.doodle && <Doodle kind={word.doodle} on={on} />}
      {word.tag && (
        <span
          className={`absolute top-full left-0 mt-[0.12em] flex w-[260px] flex-col items-start gap-2 font-sans text-[14px] leading-[1.5] font-normal tracking-normal whitespace-normal transition-all duration-700 ease-(--ease-premium) ${
            on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
          style={{ transitionDelay: on ? "450ms" : "0ms" }}
        >
          <span className={`rounded-full px-3 py-1 text-[12px] font-semibold tracking-[0.08em] uppercase ${tagTones[word.tag.tone]}`}>
            {word.tag.n} {word.tag.label}
          </span>
          <span className="text-slate-400">{word.tag.text}</span>
        </span>
      )}
    </span>
  );
}

export default function SidewaysSentence() {
  const section = useRef(null);
  const track = useRef(null);
  const [still] = useState(reduce);
  const [height, setHeight] = useState(null);

  // section height = how far the track has to travel + one screen
  useLayoutEffect(() => {
    if (still) return;
    const measure = () => {
      const t = track.current;
      if (!t) return;
      const travel = Math.max(0, t.scrollWidth - window.innerWidth);
      setHeight(travel + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [still]);

  useEffect(() => {
    if (still) return;
    let frame;
    const update = () => {
      frame = null;
      const s = section.current;
      const t = track.current;
      if (!s || !t) return;
      const rect = s.getBoundingClientRect();
      const travel = Math.max(0, t.scrollWidth - window.innerWidth);
      const span = s.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      t.style.transform = `translate3d(${-p * travel}px, 0, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [still, height]);

  const big = "font-display text-[clamp(84px,15vw,230px)] leading-[0.95] font-bold tracking-[-0.045em]";

  if (still) {
    return (
      <section className="container-page pt-24 pb-10 lg:pt-32">
        <p className={`${big} text-[clamp(56px,9vw,140px)]`}>
          {words.map((w, i) => (
            <span key={i} className={colours[w.c || "white"]}>
              {w.t}{" "}
            </span>
          ))}
        </p>
      </section>
    );
  }

  return (
    <section ref={section} className="relative" style={{ height: height ?? "300vh" }} aria-label="We design it, build it and make sure people see it.">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[60%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[140px]" />
        <div ref={track} className={`relative flex items-end pr-[12vw] pl-[8vw] whitespace-nowrap will-change-transform ${big}`} aria-hidden="true">
          {stickers.map((st, k) => (
            <span
              key={k}
              className="pointer-events-none absolute"
              style={{ left: `${st.left}em`, top: `${st.top}em` }}
            >
              <span className="block animate-float" style={{ "--tilt": `${st.tilt}deg`, animationDelay: `${st.delay}s` }}>
                {st.pavora ? (
                  <span className="grid size-[0.42em] place-items-center rounded-[0.1em] bg-gradient-to-br from-blue-400 via-blue-600 to-blue-800 shadow-[0_20px_50px_-10px_rgba(37,99,235,0.7)]">
                    <Symbol color="#FFFFFF" className="h-[0.25em] w-auto" />
                  </span>
                ) : (
                  <img src={st.img} alt="" className="block w-[0.42em] max-w-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.5)]" />
                )}
              </span>
            </span>
          ))}
          {words.map((w, i) => (
            <Fragment key={i}>
              <Word word={w} still={false} />
              {i < words.length - 1 && <span className="inline-block w-[0.26em] shrink-0" />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
