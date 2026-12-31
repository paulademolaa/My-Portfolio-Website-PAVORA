import Reveal from "./Reveal.jsx";
import ServiceIcon from "./ServiceIcon.jsx";
import { serviceGroups } from "../data/content.js";
import { TapCursor } from "./FigmaCursor.jsx";

// The three service groups (Design, Build, Visibility), laid out like The Profixr:
// number, big title, grey line, then each service with its icon, name and description.
//   detailed: shows the longer description of each service (Services page)
// Word on the cursor tag that taps each service icon as it scrolls in
const tapLabels = {
  identity: "Brand",
  interface: "UI/UX",
  deck: "Decks",
  website: "Web",
  webapp: "Apps",
  security: "Security",
  strategy: "Strategy",
  ads: "Ads",
};

// Mouse light inside a card: follows the pointer while it is over the card
const followLight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export default function ServiceGroups({ detailed = false }) {
  return (
    // Hovering one card lifts it and softly fades the other two (computers only)
    <div className="service-grid grid gap-5 md:gap-6 lg:grid-cols-3">
      {serviceGroups.map((group, gi) => (
        <Reveal key={group.title} delay={gi * 100} className="h-full">
          <article
            onMouseMove={followLight}
            className="service-card glass-card group/card relative isolate flex h-full flex-col overflow-hidden rounded-[28px] p-7 md:p-9"
          >
            {/* light that follows the mouse, and a thin glowing top edge */}
            <span aria-hidden="true" className="service-card-light pointer-events-none absolute inset-0 -z-10" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
            />
            <span className="text-[15px] leading-none font-medium text-blue-400 tabular-nums transition-colors duration-300 group-hover/card:text-blue-300">
              {group.number}
            </span>
            <h3 className="mt-6 font-display text-[34px] leading-[1.1] font-semibold tracking-[-0.03em]">
              {group.title}
            </h3>
            <p className="mt-3 text-[16px] leading-[1.5] text-slate-400">{group.line}</p>

            <ul className="mt-8">
              {group.services.map((service, si) => (
                <li key={service.title} className="group/row border-t border-white/[0.08] py-6 last:pb-0">
                  <div className="flex items-center gap-4">
                    <span className="relative grid size-10 shrink-0 place-items-center rounded-[12px] bg-blue-600/15 text-blue-400 transition-all duration-300 ease-(--ease-premium) group-hover/row:scale-105 group-hover/row:bg-blue-600 group-hover/row:text-white group-hover/row:shadow-[0_0_22px_rgba(37,99,235,0.6)]">
                      <ServiceIcon name={service.icon} className="size-5" />
                      <TapCursor label={tapLabels[service.icon]} tone={si % 2 ? "sky" : "blue"} x={64} y={64} delay={200 + si * 450} threshold={0.9} />
                    </span>
                    <h4 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.01em] transition-all duration-300 ease-(--ease-premium) group-hover/row:translate-x-1 group-hover/row:text-blue-200">
                      {service.title}
                    </h4>
                  </div>
                  <p className="mt-4 text-[15px] leading-[1.6] text-slate-400 transition-colors duration-300 group-hover/row:text-slate-300">
                    {detailed ? service.details : service.summary}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
