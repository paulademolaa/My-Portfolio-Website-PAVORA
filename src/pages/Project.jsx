import { Link, useLocation, useParams } from "react-router-dom";
import Icon from "../components/Icons.jsx";
import { GlowLayers } from "../components/Button.jsx";
import { Eyebrow } from "../components/PageTitle.jsx";
import Reveal from "../components/Reveal.jsx";
import NotFound from "./NotFound.jsx";
import DeckViewer from "../components/DeckViewer.jsx";
import { projects } from "../data/projects.js";
import { useSeo } from "../components/Seo.jsx";

// Individual project page — editorial case-study layout:
// back link → category → big title → one-line summary → details row →
// cover → numbered story sections, each followed by a full-width picture →
// next projects.

const label = "text-[12px] leading-[1.4] font-medium tracking-[0.12em] uppercase";

// A picture that fades up and settles from a slight zoom as it appears
// ratio (e.g. 1.346) shows the whole picture uncropped at its own shape
function Picture({ src, alt, ratio, className = "" }) {
  return (
    <Reveal
      className={`group overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 ${ratio ? "" : "aspect-[16/10]"} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="size-full object-cover transition-transform duration-[1.2s] ease-(--ease-premium) group-hover:scale-[1.02]"
      />
    </Reveal>
  );
}

// 01 — Challenge — text
function StorySection({ number, title, text }) {
  return (
    <section className="grid gap-3 border-t border-ink-800 pt-8 pb-14 md:grid-cols-[72px_1fr_1.35fr] md:gap-8 md:pt-10 md:pb-20">
      <Reveal as="span" className={`${label} pt-2 text-slate-500`}>
        {number}
      </Reveal>
      <Reveal as="h2" delay={80} className="font-display text-[26px] leading-[1.2] font-medium tracking-[-0.01em] md:text-[30px]">
        {title}
      </Reveal>
      <Reveal as="p" delay={160} className="max-w-[520px] text-[17px] leading-[1.65] text-slate-400 md:text-lg">
        {text}
      </Reveal>
    </section>
  );
}

// Opens the brand guidelines in the protected slide viewer
function GuidelinesButton({ slug }) {
  return (
    <Link
      to={`/work/${slug}/guidelines`}
      className="btn-glow group inline-flex shrink-0 items-center gap-2 rounded-full py-3 pr-5 pl-6 text-[15px] font-medium whitespace-nowrap text-white transition-all duration-300 active:scale-[0.97]"
    >
      <GlowLayers />
      View brand guidelines
      <Icon name="arrow-up-right" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

// Card used in "Next project"
function NextCard({ project }) {
  return (
    <Link to={`/work/${project.slug}`} className="group flex flex-col gap-4">
      <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-ink-800 bg-ink-900">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-(--ease-premium) group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-xl leading-[1.3] font-medium transition-colors duration-300 group-hover:text-blue-400 md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-[15px] text-slate-500">{project.type}</p>
        </div>
        <span className={`${label} shrink-0 pt-1.5 text-slate-500`}>{project.year}</span>
      </div>
    </Link>
  );
}

// Trims a project summary to about 160 characters for search results
function shortText(text = "") {
  if (text.length <= 160) return text;
  return text.slice(0, 157).replace(/[\s,.:;]+\S*$/, "") + "...";
}

export default function Project() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const index = projects.findIndex((p) => p.slug === slug);
  const found = projects[index];
  const onGuidelines = Boolean(found?.guidelines && pathname.endsWith("/guidelines"));
  useSeo(
    found
      ? { title: onGuidelines ? `${found.title} Guidelines` : found.title, description: shortText(found.summary), image: found.cover }
      : { title: "Page not found", noindex: true },
  );
  if (index === -1) return <NotFound />;

  const project = projects[index];
  // Presentation decks open in the slide viewer instead of a case study
  if (project.deck) return <DeckViewer title={project.title} type={project.type} deck={project.deck} />;
  const showGuidelines = project.guidelines && pathname.endsWith("/guidelines");
  const nextProjects = [1, 2].map((n) => projects[(index + n) % projects.length]).filter((p) => p.slug !== project.slug);

  const meta = [
    ["Client", project.client],
    ["Role", project.role || project.services],
    ["Year", project.year],
    ["Tools", project.tools],
  ].filter(([, v]) => v);

  // The story: each section is followed by one picture
  // Each gallery entry is shown after one story section. An entry can be
  // "path", { src, ratio } (ratio = width ÷ height, shows it uncropped),
  // or a list of those to show several pictures after that section.
  const toPic = (p) => (typeof p === "string" ? { src: p } : p);
  const pictures = [...(project.gallery || []), project.finalImage]
    .filter(Boolean)
    .map((p) => (Array.isArray(p) ? p.map(toPic) : [toPic(p)]));
  const sections = [
    ["Challenge", project.challenge],
    ["Approach", project.approach || project.solution],
    ["Outcome", project.outcome],
  ].filter(([, text]) => text);

  return (
    <article className="mx-auto w-full max-w-[1000px] px-5 md:px-8">
      {/* Header */}
      <header className="flex flex-col pt-[140px] md:pt-[170px]">
        <Reveal>
          <Link
            to="/work"
            className="group inline-flex items-center gap-1.5 border-b border-slate-500 pb-0.5 text-[15px] font-medium text-white transition-colors hover:border-blue-400 hover:text-blue-400"
          >
            <Icon name="arrow-left" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All work
          </Link>
        </Reveal>

        <Reveal delay={60} className="mt-8">
          <Eyebrow>{project.type}</Eyebrow>
        </Reveal>

        <h1 className="mt-5 font-display text-[44px] leading-[1] font-medium tracking-[-0.035em] sm:text-[64px] md:text-[96px]">
          <span className="line-mask" style={{ "--delay": "120ms" }}>
            <span>{project.title}</span>
          </span>
        </h1>

        <Reveal as="p" delay={220} className="mt-6 max-w-[680px] text-xl leading-[1.45] text-slate-200 md:text-2xl">
          {project.summary}
        </Reveal>

        {!project.link && project.linkSoon && (
          <Reveal delay={260} className="mt-8">
            <span
              aria-disabled="true"
              title="The website isn't live yet"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-ink-700 bg-ink-900 py-3 pr-5 pl-6 text-[15px] font-medium text-slate-500 select-none"
            >
              Live website coming soon
              <Icon name="arrow-up-right" className="size-4 opacity-50" />
            </span>
          </Reveal>
        )}

        {project.guidelines && (
          <Reveal delay={260} className="mt-8">
            <GuidelinesButton slug={project.slug} />
          </Reveal>
        )}

        {project.link && (
          <Reveal delay={260} className="mt-8">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="btn-glow group inline-flex items-center gap-2 rounded-full py-3 pr-5 pl-6 text-[15px] font-medium text-white transition-all duration-300 active:scale-[0.97]"
            >
              <GlowLayers />
              View live website
              <Icon name="arrow-up-right" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        )}

        <Reveal delay={300} className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 md:mt-16 md:grid-cols-4">
          {meta.map(([name, value]) => (
            <div key={name} className="flex flex-col gap-2 border-t border-ink-800 pt-3">
              <span className={`${label} text-slate-500`}>{name}</span>
              <span className="text-[15px] leading-[1.5] text-white">{value}</span>
            </div>
          ))}
        </Reveal>
      </header>

      {/* Cover */}
      <Picture src={project.cover} ratio={project.coverRatio} alt={project.title} className="mt-14 md:mt-20" />

      {/* Story */}
      <div className="mt-20 md:mt-28">
        {sections.map(([title, text], i) => (
          <div key={title}>
            <StorySection number={String(i + 1).padStart(2, "0")} title={title} text={text} />
            {(pictures[i] || []).map((p, k) => (
              <Picture
                key={p.src}
                src={p.src}
                ratio={p.ratio}
                alt={`${project.title}: ${title.toLowerCase()}${k ? ` ${k + 1}` : ""}`}
                className={`mb-14 md:mb-20 ${p.aspect || ""}`}
              />
            ))}
          </div>
        ))}
        {/* any pictures left over */}
        {pictures.slice(sections.length).flat().map((p, i) => (
          <Picture key={p.src + i} src={p.src} ratio={p.ratio} alt={`${project.title} detail`} className={`mb-14 md:mb-20 ${p.aspect || ""}`} />
        ))}
        {project.guidelines && (
          <Reveal className="mb-14 flex flex-col items-start gap-5 rounded-2xl border border-ink-800 bg-ink-900 p-6 md:mb-20 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="font-display text-2xl leading-[1.2] font-medium">See the full brand guidelines</p>
              <p className="mt-1.5 text-slate-400">All {project.guidelines.pages} pages, from the logo to the brand in use.</p>
            </div>
            <GuidelinesButton slug={project.slug} />
          </Reveal>
        )}
      </div>

      {/* Next project */}
      {nextProjects.length > 0 && (
        <section className="pt-12 pb-28 md:pt-20 md:pb-40">
          <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
            <Reveal as="h2" className="font-display text-[40px] leading-[1] font-medium tracking-[-0.03em] md:text-[64px]">
              Next <span className="text-slate-500">project</span>
            </Reveal>
            <Reveal delay={100}>
              <Link
                to="/work"
                className="group mb-1 inline-flex items-center gap-1 border-b border-slate-500 pb-0.5 text-[15px] font-medium whitespace-nowrap transition-colors hover:border-blue-400 hover:text-blue-400"
              >
                All projects
                <Icon name="arrow-up-right" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <div className="grid gap-10 md:grid-cols-2 md:gap-6">
            {nextProjects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}>
                <NextCard project={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
      {showGuidelines && (
        <DeckViewer
          title={`${project.title.replace(/ Brand (Identity|Guidelines)$/, "")} Brand Guidelines`}
          type={`${project.guidelines.pages} pages`}
          deck={project.guidelines}
          closeTo={`/work/${project.slug}`}
        />
      )}
    </article>
  );
}
