import { StatCards, ToolGrid, ProcessCards, ClientInsights } from "../components/AboutCards.jsx";
import Reveal from "../components/Reveal.jsx";
import { whatIDo, tools, process, experience } from "../data/content.js";
import { useSeo } from "../components/Seo.jsx";
import { Eyebrow, pageHeading, sectionHeading } from "../components/PageTitle.jsx";
import { Selected } from "../components/FigmaCursor.jsx";
import { TypeLine } from "../components/Typing.jsx";

function ListColumn({ title, items, delay = 0 }) {
  return (
    <Reveal delay={delay} className="flex flex-col">
      {title && (
        <h2 className="font-display text-2xl leading-[1.3] font-semibold tracking-[-0.005em]">{title}</h2>
      )}
      <ul className={title ? "pt-6" : ""}>
        {items.map((item) => (
          <li
            key={item}
            className="group flex items-center gap-3 border-b border-ink-800 py-3.5 leading-[1.6] text-slate-400 transition-colors duration-300 hover:text-white"
          >
            <span className="h-px w-0 bg-blue-500 transition-all duration-500 ease-(--ease-premium) group-hover:w-4" />
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function About() {
  useSeo({ title: "About Paul Ademola, Brand & UI/UX Designer", description: "Paul Ademola is a brand and UI/UX designer in Lagos and the founder of PAVORA. 7+ years in logo and graphic design, now designing and building websites and apps." });
  // Replace these files in public/images/about/ with your own photos
  const photos = [
    { src: "/images/about/photo-1.jpg", tilt: "lg:-rotate-2", offset: "" },
    { src: "/images/about/photo-2.jpg", tilt: "lg:rotate-2", offset: "lg:mt-3" },
    { src: "/images/about/photo-3.jpg", tilt: "lg:-rotate-1", offset: "" },
    { src: "/images/about/photo-4.jpg", tilt: "lg:rotate-3", offset: "lg:mt-4" },
  ];

  return (
    <>
      {/* Intro */}
      <section className="container-page flex flex-col items-center gap-7 pt-[150px] pb-20 text-center md:pt-[193px]">
        <div className="pop-in h-[200px] w-40 overflow-hidden rounded-2xl" style={{ "--delay": "100ms" }}>
          <img src="/images/paul-ademola.jpg" alt="Paul Ademola" className="size-full object-cover" />
        </div>
        <Eyebrow>The story</Eyebrow>
        <h1 className={`max-w-[920px] ${pageHeading}`}>
          <span className="line-mask" style={{ "--delay": "250ms" }}>
            <span>
              Born from a gap <span className="text-slate-500">founders kept facing.</span>
            </span>
          </span>
        </h1>
        <Reveal delay={400} className="flex max-w-[640px] flex-col gap-4 text-lg leading-[1.6] text-slate-400">
          <p className="text-white">PAVORA began with a simple observation.</p>
          <p>
            While designing logos and websites for founders, I kept hearing the same story. They had a great
            idea, but had to hire a logo designer, a web designer and a developer, and nothing matched.
          </p>
          <p>
            <TypeLine text="That gap became the foundation of PAVORA. Today I design your brand, your website and your app, then build them, so everything feels like one." />
          </p>
        </Reveal>
      </section>

      {/* Stats — cards slide from a staircase into a row as you scroll */}
      <section className="container-page">
        <StatCards />
      </section>

      {/* Client insights from Upwork — bars fill in as you scroll */}
      <section className="container-page pt-24 lg:pt-[120px]">
        <ClientInsights />
      </section>

      {/* What I do */}
      <section className="container-page pt-24 lg:pt-[120px]">
        <div className="grid gap-10 md:grid-cols-[360px_1fr] md:gap-16">
          <Reveal className="flex flex-col items-start gap-4">
            <Eyebrow>Skills</Eyebrow>
            <h2 className={sectionHeading}>
              What{" "}
              <Selected>
                <span className="text-slate-500">I do</span>
              </Selected>
            </h2>
          </Reveal>
          <ListColumn items={whatIDo} />
        </div>
      </section>

      {/* Tools — tiles spin in 3D when you hover them */}
      <section className="container-page flex flex-col gap-10 pt-24 lg:pt-[120px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <Reveal className="flex flex-col items-center gap-4">
            <Eyebrow>Toolkit</Eyebrow>
            <h2 className={sectionHeading}>
              Tools I{" "}
              <Selected>
                <span className="text-slate-500">work with</span>
              </Selected>
            </h2>
          </Reveal>
          <Reveal delay={100} as="p" className="mx-auto max-w-[520px] leading-[1.6] text-slate-400">
            The software behind every project, from the first wireframe to the shipped build.
          </Reveal>
        </div>
        <ToolGrid tools={tools} />
      </section>

      {/* How I work — cards fly in one by one as you scroll */}
      <section className="container-page pt-24 lg:pt-[120px]">
        <ProcessCards
          steps={process}
          heading={
            <div className="flex flex-col items-center gap-4 text-center">
              <Eyebrow>Process</Eyebrow>
              <h2 className={sectionHeading}>
                How <span className="text-slate-500">I work</span>
              </h2>
              <p className="mx-auto max-w-[520px] leading-[1.6] text-slate-400">
                Four steps that keep every project clear, on time and built to last.
              </p>
            </div>
          }
        />
      </section>

      {/* Experience */}
      <section className="container-page flex flex-col gap-6 pt-24 lg:pt-[120px]">
        <Reveal className="flex flex-col items-start gap-4">
          <Eyebrow>Career</Eyebrow>
          <h2 className={sectionHeading}>
            Work <span className="text-slate-500">experience</span>
          </h2>
        </Reveal>
        <div>
          {experience.map((job, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="grid gap-1 border-b border-ink-800 py-5 transition-colors duration-300 hover:bg-ink-900/60 md:grid-cols-[1fr_1fr_8.5rem] md:items-center md:gap-6 md:px-2">
                <span className="font-display text-lg leading-[1.3] font-semibold">{job.role}</span>
                <span className="leading-[1.6] text-slate-400">{job.place}</span>
                <span className="leading-[1.6] text-slate-500 md:text-right">{job.years}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Photos */}
      <section className="container-page grid grid-cols-2 gap-5 py-24 md:grid-cols-4 lg:py-[120px]">
        {photos.map((photo, i) => (
          <Reveal key={photo.src} delay={i * 100} className={photo.offset}>
            <div
              className={`aspect-[280/340] overflow-hidden rounded-2xl transition-all duration-700 ease-(--ease-premium) hover:-translate-y-3 hover:rotate-0 ${photo.tilt}`}
            >
              <img src={photo.src} alt="" loading="lazy" className="size-full object-cover" />
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}
