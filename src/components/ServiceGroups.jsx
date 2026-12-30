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
  strategy: "Strategy",
  ads: "Ads",
};

export default function ServiceGroups({ detailed = false }) {
  return (
    <div className="grid gap-5 md:gap-6 lg:grid-cols-3">
      {serviceGroups.map((group, gi) => (
        <Reveal key={group.title} delay={gi * 100} className="h-full">
          <article className="glass-card flex h-full flex-col rounded-[28px] p-7 md:p-9">
            <span className="text-[15px] leading-none font-medium text-blue-400 tabular-nums">{group.number}</span>
            <h3 className="mt-6 font-display text-[34px] leading-[1.1] font-semibold tracking-[-0.03em]">
              {group.title}
            </h3>
            <p className="mt-3 text-[16px] leading-[1.5] text-slate-400">{group.line}</p>

            <ul className="mt-8">
              {group.services.map((service, si) => (
                <li key={service.title} className="border-t border-white/[0.08] py-6 last:pb-0">
                  <div className="flex items-center gap-4">
                    <span className="relative grid size-10 shrink-0 place-items-center rounded-[12px] bg-blue-600/15 text-blue-400">
                      <ServiceIcon name={service.icon} className="size-5" />
                      <TapCursor label={tapLabels[service.icon]} tone={si % 2 ? "sky" : "blue"} x={64} y={64} delay={200 + si * 450} threshold={0.9} />
                    </span>
                    <h4 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.01em]">{service.title}</h4>
                  </div>
                  <p className="mt-4 text-[15px] leading-[1.6] text-slate-400">{detailed ? service.details : service.summary}</p>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
