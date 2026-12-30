import Reveal from "./Reveal.jsx";
import { Eyebrow, TwoTone, sectionHeading } from "./PageTitle.jsx";

// Section heading: dot label, heading (white then grey, + optional count) on the left, intro on the right
export default function SectionTitle({ label, title, grey, count, intro, as: Heading = "h2" }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <Reveal className="flex flex-col items-start gap-4">
        {label && (
          <Eyebrow>
            {label}
            {count && <span className="text-slate-500">({count})</span>}
          </Eyebrow>
        )}
        <Heading className={sectionHeading}>
          <TwoTone white={title} grey={grey} select />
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
