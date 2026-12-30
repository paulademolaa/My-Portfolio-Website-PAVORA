import Icon from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import ServiceIcon from "./ServiceIcon.jsx";
import { serviceGroups } from "../data/content.js";

// Light that follows the mouse across a glass card
function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

// The three service groups (Design, Build, Visibility) as glass cards.
//   detailed: also lists what each service includes (Services page)
export default function ServiceGroups({ detailed = false }) {
  return (
    <div className="flex flex-col gap-5 md:gap-6">
      {serviceGroups.map((group, gi) => (
        <Reveal key={group.title} delay={gi * 80}>
          <article
            onPointerMove={spotlight}
            className="glass-card group grid gap-8 rounded-3xl p-6 min-[360px]:p-7 md:p-10 lg:grid-cols-[minmax(260px,0.8fr)_2fr] lg:gap-14 lg:p-12"
          >
            <span aria-hidden="true" className="glass-spot" />

            {/* Group name */}
            <div className="relative z-[1] flex flex-col gap-3 lg:self-start">
              <div className="flex items-center gap-3">
                <span className="text-[15px] leading-none font-medium tracking-[0.02em] text-blue-400 tabular-nums">{group.number}</span>
                <span className="h-px w-10 bg-gradient-to-r from-blue-500/70 to-transparent" />
              </div>
              <h3 className="font-display text-[34px] leading-[1.1] font-medium tracking-[-0.025em] md:text-[44px]">{group.title}</h3>
              <p className="max-w-[300px] text-[17px] leading-[1.55] text-slate-400">{group.line}</p>
            </div>

            {/* Services in the group */}
            <ul className="relative z-[1] flex flex-col">
              {group.services.map((service, si) => (
                <li
                  key={service.title}
                  className={`group/item flex gap-4 py-6 first:pt-0 last:pb-0 md:gap-5 md:py-7 ${
                    si > 0 ? "border-t border-white/[0.07]" : ""
                  }`}
                >
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl border border-white/[0.09] bg-gradient-to-b from-white/[0.08] to-white/[0.02] text-blue-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-500 ease-(--ease-premium) group-hover/item:border-blue-400/50 group-hover/item:text-white group-hover/item:shadow-[0_0_28px_-6px_rgba(59,130,246,0.8),inset_0_1px_0_rgba(255,255,255,0.15)] md:size-14">
                    <ServiceIcon name={service.icon} className="size-[22px] md:size-6" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-2 pt-0.5">
                    <h4 className="font-display text-[19px] leading-[1.3] font-medium tracking-[-0.01em] md:text-[22px]">{service.title}</h4>
                    <p className="max-w-[560px] leading-[1.6] text-slate-400">{service.summary}</p>
                    {detailed && (
                      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-[14px] leading-[1.4] text-slate-300">
                            <Icon name="check" className="size-4 text-blue-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
