import Reveal from "./Reveal.jsx";

// Small label with a glowing blue dot, e.g. "• SELECTED WORK"
export function Eyebrow({ children, className = "" }) {
  return (
    <span
      className={`flex items-center gap-2.5 text-xs leading-[1.4] font-medium tracking-[0.14em] text-slate-400 uppercase ${className}`}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
      {children}
    </span>
  );
}

// Big bold page heading: the first part in white, the second part in grey.
export function TwoTone({ white, grey, children }) {
  return (
    <>
      {white}
      {grey && (
        <>
          {" "}
          <span className="text-slate-500">{grey}</span>
        </>
      )}
      {children}
    </>
  );
}

// Section headings further down a page: same look, a step smaller.
export const sectionHeading =
  "font-display text-[32px] leading-[1.1] font-bold tracking-[-0.025em] md:text-[48px]";

export const pageHeading =
  "font-display text-[40px] leading-[1.05] font-bold tracking-[-0.03em] md:text-[64px]";

// The title at the top of every inner page (same style on every page):
//   label  -> small dot label
//   white  -> first part of the heading (white)
//   grey   -> second part of the heading (grey)
//   count  -> optional small number after the heading, e.g. "18"
//   intro  -> one short line underneath
export default function PageTitle({ label, white, grey, count, intro, align = "left", className = "" }) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-5 ${center ? "items-center text-center" : "items-start"} ${className}`}>
      <Reveal>
        <Eyebrow>{label}</Eyebrow>
      </Reveal>
      <h1 className={`max-w-[920px] ${pageHeading}`}>
        <span className="line-mask" style={{ "--delay": "120ms" }}>
          <span>
            <TwoTone white={white} grey={grey}>
              {count && (
                <sup className="ml-2 align-top text-[13px] font-medium tracking-[0.1em] text-slate-400">({count})</sup>
              )}
            </TwoTone>
          </span>
        </span>
      </h1>
      {intro && (
        <Reveal delay={240} as="p" className="max-w-[580px] text-lg leading-[1.6] text-slate-400">
          {intro}
        </Reveal>
      )}
    </div>
  );
}
