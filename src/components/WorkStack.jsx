import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";

// Selected Works as stacking glass cards.
// Each card sticks near the top of the screen. As the next card slides
// up over it, the card underneath tilts back, shrinks and dims, like a
// deck of cards, and shows through the frosted glass of the card on top.
// Projects come from src/data/projects.js.

const STICKY_TOP = 104; // px from the top of the screen (just under the navbar)

// Soft light that follows the mouse across the glass
function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function StackCard({ project, index }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      onPointerMove={spotlight}
      className="glass-card group grid gap-5 rounded-3xl p-4 md:grid-cols-2 md:gap-6 md:p-5"
    >
      <span aria-hidden="true" className="glass-spot" />
      <span aria-hidden="true" className="stack-dim" />
      {/* Text side */}
      <div className="relative z-[1] flex flex-col p-2 md:p-8 lg:p-10">
        {/* Small number above the title (like the Services cards) */}
        <span className="text-[15px] leading-none font-medium tracking-[0.02em] text-slate-500 tabular-nums">{number}</span>

        <div className="mt-4 flex flex-col gap-3">
          <h3 className="font-display text-2xl leading-[1.2] font-medium tracking-[-0.01em] md:text-[32px]">
            {project.title}
          </h3>
          <p className="max-w-[440px] leading-[1.6] text-slate-400">
            {project.type}. {project.summary}
          </p>
        </div>

        <div className="md:mt-auto md:pt-12">
          {project.tags && (
            <ul className="mt-7 flex flex-wrap gap-2 md:mt-0">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/[0.07] bg-white/[0.04] px-3 py-1.5 text-[13px] leading-none font-medium text-slate-400 transition-colors duration-300 group-hover:text-white"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-9 md:mt-8">
            <Button to={`/work/${project.slug}`} variant="light" icon="arrow-up-right">
              View project
            </Button>
          </div>
        </div>
      </div>

      {/* Picture side — click it to open the project */}
      <Link
        to={`/work/${project.slug}`}
        aria-label={`Open ${project.title}`}
        className="relative z-[1] block aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-ink-800 ring-1 ring-white/10 ring-inset md:aspect-auto md:min-h-[480px]"
      >
        <img
          src={project.cover}
          alt={`${project.title}, ${project.type}`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-(--ease-premium) group-hover:scale-[1.05]"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10 ring-inset" />
      </Link>
    </article>
  );
}

export default function WorkStack({ projects }) {
  const cardRefs = useRef([]);

  useEffect(() => {
    // Skip the 3D effect for people who prefer less motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    const update = () => {
      const cards = cardRefs.current.filter(Boolean);
      const isPhone = window.innerWidth < 768; // cards just scroll normally on phones
      cards.forEach((card, i) => {
        const inner = card.firstElementChild;
        const next = cards[i + 1];
        if (!next || isPhone) {
          inner.style.transform = "";
          inner.style.setProperty("--dim", "0");
          return;
        }

        // progress = 0 while the next card is a full card-height away,
        // and 1 once it has slid all the way up over this card
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
        const progress = Math.min(Math.max(1 - gap / card.offsetHeight, 0), 1);

        // Only tilt a card once another starts covering it. A 3D transform on the
        // card in front would switch its frosted glass blur off in Chrome.
        if (progress <= 0.001) {
          inner.style.transform = "";
          inner.style.willChange = "";
        } else {
          inner.style.transform = `perspective(1600px) translateY(${-progress * 36}px) rotateX(${progress * 12}deg) scale(${1 - progress * 0.1})`;
          inner.style.willChange = "transform";
        }
        inner.style.setProperty("--dim", String(progress * 0.6));
      });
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
  }, [projects]);

  return (
    <div className="relative isolate flex flex-col gap-6 md:gap-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="ambient-orb top-[4%] -left-[12%] size-[520px] bg-blue-600/30" />
        <span className="ambient-orb top-[38%] -right-[14%] size-[600px] bg-indigo-500/20" />
        <span className="ambient-orb top-[72%] left-[18%] size-[520px] bg-blue-500/20" />
      </div>
      {projects.map((project, i) => (
        <div
          key={project.slug}
          ref={(el) => (cardRefs.current[i] = el)}
          className="md:sticky"
          style={{ top: STICKY_TOP }}
        >
          <div className="origin-top">
            <Reveal>
              <StackCard project={project} index={i} />
            </Reveal>
          </div>
        </div>
      ))}
    </div>
  );
}
