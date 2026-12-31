import Button from "../components/Button.jsx";
import Stats from "../components/Stats.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import WorkStack from "../components/WorkStack.jsx";
import ServiceGroups from "../components/ServiceGroups.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Mockup from "../components/Mockups.jsx";
import HeroBackground from "../components/HeroBackground.jsx";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import { Symbol } from "../components/Logo.jsx";
import { projects } from "../data/projects.js";
import { servicesGuide } from "../data/content.js";
import { site } from "../data/site.js";
import { useSeo } from "../components/Seo.jsx";
import { Eyebrow, pageHeading } from "../components/PageTitle.jsx";
import { ProcessStrip } from "../components/ProcessSteps.jsx";
import { HeroCursors, TapCursor } from "../components/FigmaCursor.jsx";
import HeroBar from "../components/HeroBar.jsx";
import HeroIdeas from "../components/HeroIdeas.jsx";
import SidewaysSentence from "../components/SidewaysSentence.jsx";

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-[150px] pb-20 md:pt-[180px] lg:pb-[120px]">
      <HeroCursors />
      <HeroIdeas />
      {/* Background: grid, glow and drifting stars (src/components/HeroBackground.jsx) */}
      <HeroBackground />

      <div className="container-page relative flex flex-col items-center text-center">
        {/* Location pill */}
        <div className="pop-in flex items-center gap-2 rounded-full border border-ink-800 bg-ink-900 py-1.5 pr-3.5 pl-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-blue-500" />
          </span>
          {/* very small phones (under 380px) get the shorter line so it stays on one line */}
          <span className="text-xs leading-[1.6] whitespace-nowrap text-slate-400 sm:text-sm">
            <span className="min-[380px]:hidden">{site.locationShort}</span>
            <span className="hidden min-[380px]:inline">{site.location}</span>
          </span>
        </div>

        {/* Big headline. Everything inside uses "em" so it scales with the font size. */}
        <h1 className="relative mt-8 font-display text-[54px] leading-[0.95] min-[360px]:text-[64px] font-bold tracking-[-0.04em] uppercase sm:text-[104px] lg:text-[160px]">
          <span className="line-mask" style={{ "--delay": "150ms" }}>
            <span>Creative</span>
          </span>
          <span className="line-mask" style={{ "--delay": "280ms" }}>
            <span>Studio</span>
          </span>

          {/* Your photo — replace public/images/paul-ademola.jpg to change it */}
          <img
            src="/images/paul-ademola.jpg"
            alt="Paul Ademola"
            className="pop-in absolute top-[-0.44em] left-[-0.1em] size-[0.62em] rounded-full border-[3px] border-white object-cover shadow-[0_10px_40px_rgba(37,99,235,0.45)]"
            style={{ "--delay": "650ms" }}
          />

          {/* PAVORA app icon */}
          <span
            className="pop-in absolute top-[0.06em] left-[4.38em] w-max"
            style={{ "--delay": "800ms" }}
          >
            <span
              className="grid size-[0.62em] animate-float place-items-center rounded-[0.14em] bg-gradient-to-br from-blue-400 via-blue-600 to-blue-800 shadow-[0_20px_50px_-10px_rgba(37,99,235,0.7)]"
              style={{ "--tilt": "10deg" }}
            >
              <Symbol color="#FFFFFF" className="h-[0.37em] w-auto" />
            </span>
          </span>

          {/* Tool icons */}
          <span className="pop-in absolute top-[1.69em] left-[-0.16em] w-max" style={{ "--delay": "950ms" }}>
            <img
              src="/images/vscode.webp"
              alt=""
              className="w-[0.45em] max-w-none animate-float-slow drop-shadow-[0_12px_24px_rgba(37,99,235,0.5)]"
              style={{ "--tilt": "-12deg", animationDelay: "1s" }}
            />
          </span>
          <span
            className="pop-in absolute top-[1.75em] left-[4.1em] w-max sm:top-[2.75em] sm:left-[4.4em]"
            style={{ "--delay": "1100ms" }}
          >
            <img
              src="/images/figma.webp"
              alt=""
              className="w-[0.54em] max-w-none animate-float drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
              style={{ "--tilt": "8deg", animationDelay: "2s" }}
            />
          </span>
        </h1>

        <Reveal delay={450}>
          <p className="mt-8 font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.01em] sm:text-[32px] lg:text-[40px]">
            for brands, websites &amp; apps
          </p>
        </Reveal>
        <Reveal delay={550}>
          <p className="mx-auto mt-8 max-w-[480px] leading-[1.6] text-slate-400">
            An independent design studio crafting brands, websites and apps for startups and growing
            businesses ready to stand out online.
          </p>
        </Reveal>
        <Reveal delay={650} className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-2.5">
          <Button to="/work" data-hero-cta="" className="min-w-[220px] sm:min-w-0">
            Explore the Work
          </Button>
          <Button to="/contact" variant="secondary" className="min-w-[220px] sm:min-w-0">
            Start a Project
          </Button>
        </Reveal>
      </div>
      <Reveal delay={800}>
        <HeroBar />
      </Reveal>
    </section>
  );
}

/* ---------------- How it works (short) ---------------- */
function HowItWorks() {
  return (
    <section className="container-page flex flex-col gap-12 pt-28 lg:gap-14 lg:pt-40">
      <SectionTitle
        label="Process"
        title="How it works"
        grey="four clear steps"
        intro="Start with your brand, see it designed, then build and launch it. You can stop after any step."
        typeIntro
      />
      <ProcessStrip />
      <Reveal>
        <Button to="/services#process" variant="secondary">
          See the full process
        </Button>
      </Reveal>
    </section>
  );
}

/* ---------------- Upwork stats ---------------- */
function UpworkStats() {
  return (
    <section className="container-page flex flex-col items-center gap-5 pt-6">
      <Stats className="w-full" />
      <Button href={site.links.upwork} variant="secondary" icon="arrow-up-right">
        View my Upwork profile
      </Button>
    </section>
  );
}

/* ---------------- Selected works ---------------- */
function SelectedWorks() {
  return (
    <section id="work" className="container-page flex flex-col gap-14 pt-24 lg:pt-[120px]">
      <SectionTitle
        label="Portfolio"
        title="Selected"
        grey="works"
        count={String(projects.length).padStart(2, "0")}
        intro="Recent brand identities, website and app designs, developed websites and pitch decks."
      />
      {/* Stacking cards — see src/components/WorkStack.jsx */}
      <WorkStack projects={projects.slice(0, 6)} />
      <Reveal className="flex justify-center">
        <Button to="/work" variant="secondary">
          View all works
        </Button>
      </Reveal>
    </section>
  );
}

/* ---------------- Services ---------------- */
function Services() {
  return (
    <section id="services" className="container-page flex scroll-mt-24 flex-col gap-14 pt-28 lg:pt-40">
      <SectionTitle
        label="Services"
        title="Services"
        grey="from logo to launch"
        intro="Three ways we help, in the order most projects follow. We design your brand, build your website, then help the right people find you."
      />
      <ServiceGroups />
      <Reveal className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Button to="/services" variant="secondary" icon="arrow-up-right" className="w-full sm:w-auto">
          See all services
        </Button>
        <a
          data-cursor-label="Download"
          href={servicesGuide.href}
          download
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[15px] leading-[1.5] font-medium text-slate-300 transition-colors duration-300 hover:text-white sm:w-auto"
        >
          <Icon name="download" className="size-5 transition-transform duration-300 group-hover:translate-y-0.5" />
          Get the free guide (PDF)
        </a>
      </Reveal>
    </section>
  );
}

/* ---------------- About teaser ---------------- */
function AboutTeaser() {
  const photos = [
    { kind: "photo", offset: "lg:mt-0", tilt: "lg:-rotate-3" },
    { kind: "web", offset: "lg:mt-4", tilt: "lg:rotate-2" },
    { kind: "brand", offset: "lg:mt-1", tilt: "lg:-rotate-1" },
    { kind: "mobile", offset: "lg:mt-5", tilt: "lg:rotate-3" },
  ];

  return (
    <section className="container-page pt-28 lg:pt-40">
      <Reveal focus className="relative isolate flex flex-col items-center gap-7 overflow-hidden rounded-3xl border border-ink-800 bg-ink-900 px-5 pt-16 pb-12 text-center md:px-16 md:pt-24 md:pb-[72px]">
        <HeroBackground glow={false} edge="rgba(13,22,49,0.9)" className="-z-10" />
        <div className="pointer-events-none absolute -top-[180px] left-1/2 h-[300px] w-[700px] -translate-x-1/2 animate-glow rounded-full bg-blue-600 blur-[160px]" />
        <Eyebrow className="relative">About</Eyebrow>
        <h2 className={`relative ${pageHeading}`}>
          Beyond <span className="text-slate-500">the pixels</span>
        </h2>
        <p className="relative max-w-[500px] leading-[1.6] text-slate-400">
          I'm Paul, the founder of PAVORA. I've designed logos and brands for 7+ years and websites since
          2024, so your brand, website and pitch deck all come from one person.
        </p>
        <Button to="/about" variant="light" className="relative">
          More About Me
        </Button>

        <div className="relative mt-6 grid w-full max-w-[1000px] grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {photos.map((p, i) => (
            <Reveal key={i} delay={i * 100} className={p.offset}>
              <div
                className={`group aspect-[220/270] overflow-hidden rounded-2xl transition-all duration-700 ease-(--ease-premium) hover:-translate-y-3 hover:rotate-0 ${p.tilt}`}
              >
                {p.kind === "photo" ? (
                  <img
                    src="/images/paul-ademola.jpg"
                    alt="Paul Ademola"
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <Mockup kind={p.kind} className="size-full" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  useSeo();
  return (
    <>
      <Hero />
      <SidewaysSentence />
      <UpworkStats />
      <SelectedWorks />
      <Services />
      <HowItWorks />
      <AboutTeaser />
      <Testimonials />
    </>
  );
}
