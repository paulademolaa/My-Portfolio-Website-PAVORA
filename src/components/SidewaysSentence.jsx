import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";

// A giant sentence that slides sideways while you scroll down (the section
// sticks and the words move left). In PAVORA's style the words start as thin
// outlines, like the footer logo, and fill in as they pass the blue light
// line. The three service words then get a Figma selection box with a name
// and a short line. People who prefer less motion get plain wrapped text.

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const words = [
  { t: "We" },
  { t: "design", key: { label: "Design", text: "Logos, UI/UX and pitch decks people remember." } },
  { t: "it," },
  { t: "build", key: { label: "Build", text: "Websites, web apps, care and security." } },
  { t: "it" },
  { t: "and" },
  { t: "make" },
  { t: "sure" },
  { t: "people" },
  { t: "see", key: { label: "Visibility", text: "Brand strategy, flyers and ads that get you seen." } },
  { t: "it." },
];

// where the light line sits, as a share of the screen width
const LIGHT = 0.62;

export default function SidewaysSentence() {
  const section = useRef(null);
  const track = useRef(null);
  const wordEls = useRef([]);
  const [still] = useState(reduce);
  const [height, setHeight] = useState(null);
  const [selected, setSelected] = useState({});

  // section height = how far the track has to travel + one screen
  useLayoutEffect(() => {
    if (still) return;
    const measure = () => {
      const t = track.current;
      if (!t) return;
      setHeight(Math.max(0, t.scrollWidth - window.innerWidth) + window.innerHeight);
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
      const travel = Math.max(0, t.scrollWidth - window.innerWidth);
      const span = s.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -s.getBoundingClientRect().top / span)) : 0;
      t.style.transform = `translate3d(${-p * travel}px, 0, 0)`;

      // fill each word as it passes the light line
      const line = window.innerWidth * LIGHT;
      const next = {};
      wordEls.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const fill = Math.min(1, Math.max(0, (line - r.left) / r.width));
        el.style.setProperty("--fill", `${(fill * 100).toFixed(1)}%`);
        if (words[i].key) next[i] = fill >= 1;
      });
      setSelected((old) => (Object.keys(next).some((k) => old[k] !== next[k]) ? next : old));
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
            <span key={i} className={w.key ? "text-blue-400" : "text-white"}>
              {w.t}{" "}
            </span>
          ))}
        </p>
      </section>
    );
  }

  return (
    <section
      ref={section}
      className="relative"
      style={{ height: height ?? "300vh" }}
      aria-label="We design it, build it and make sure people see it."
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[60%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

        {/* the light line the words fill in at */}
        <div className="pointer-events-none absolute inset-y-[18%] w-px" style={{ left: `${LIGHT * 100}%` }} aria-hidden="true">
          <span className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/70 to-transparent" />
          <span className="sentence-light absolute inset-x-[-1px] h-24 bg-gradient-to-b from-transparent via-blue-300 to-transparent shadow-[0_0_16px_rgba(96,165,250,0.9)]" />
        </div>

        <div ref={track} className={`relative flex items-end pr-[40vw] pl-[8vw] whitespace-nowrap will-change-transform ${big}`} aria-hidden="true">
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="relative inline-block">
                <span ref={(el) => (wordEls.current[i] = el)} className={`sentence-word ${w.key ? "is-key" : ""}`}>
                  {w.t}
                </span>
                {w.key && (
                  <span
                    className={`pointer-events-none absolute -inset-x-[0.08em] -top-[0.02em] -bottom-[0.06em] font-sans tracking-normal transition-all duration-500 ease-(--ease-premium) ${
                      selected[i] ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
                    }`}
                  >
                    <span className="absolute inset-0 border border-blue-500" />
                    {["-top-[4px] -left-[4px]", "-top-[4px] -right-[4px]", "-bottom-[4px] -left-[4px]", "-bottom-[4px] -right-[4px]"].map((pos) => (
                      <span key={pos} className={`absolute size-[8px] border border-blue-500 bg-white ${pos}`} />
                    ))}
                    <span className="absolute bottom-full left-0 mb-2 text-[13px] leading-none font-medium text-blue-300">{w.key.label}</span>
                    <span className="absolute top-full left-0 mt-4 w-[260px] text-[14px] leading-[1.5] font-normal whitespace-normal text-slate-400">
                      {w.key.text}
                    </span>
                  </span>
                )}
              </span>
              {i < words.length - 1 && <span className="inline-block w-[0.26em] shrink-0" />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
