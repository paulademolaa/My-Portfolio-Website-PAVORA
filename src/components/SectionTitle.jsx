import Reveal from "./Reveal.jsx";
import { Eyebrow, TwoTone, sectionHeading } from "./PageTitle.jsx";

// Section heading: dot label, heading (white then grey, + optional count) on the left, intro on the right
export default function SectionTitle({ label, title, grey, count, intro, as: Heading = "h2" }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <Reveal className="flex flex-col items-start gap-4">
        {label && <Eyebrow>{label}</Eyebrow>}
        <Heading className={sectionHeading}>
          <TwoTone white={title} grey={grey}>
            {count && (
              <sup className="ml-2 align-top text-[13px] font-medium tracking-[0.1em] text-slate-400">({count})</sup>
            )}
          </TwoTone>
        </Heading>
      </Reveal>
      {intro && (
        <Reveal delay={120} as="p" className="max-w-[440px] text-base leading-[1.6] text-slate-400 md:text-right md:text-lg">
          {intro}
        </Reveal>
      )}
    </div>
  );
}
