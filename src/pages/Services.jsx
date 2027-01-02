import Button, { GlowLayers } from "../components/Button.jsx";
import PageTitle from "../components/PageTitle.jsx";
import Icon from "../components/Icons.jsx";
import ServiceGroups from "../components/ServiceGroups.jsx";
import Reveal from "../components/Reveal.jsx";
import ProcessSteps, { WorkingTogether } from "../components/ProcessSteps.jsx";
import { SymbolHairline } from "../components/Logo.jsx";
import { servicesGuide } from "../data/content.js";
import { site } from "../data/site.js";
import { useSeo } from "../components/Seo.jsx";
import { TypeWords } from "../components/Typing.jsx";

// The full-detail PDF lives in public/files/ — replace the file to update it
function DownloadButton({ variant = "primary", className = "" }) {
  const styles =
    variant === "light"
      ? "bg-white text-ink-950 hover:bg-blue-100"
      : "btn-glow text-white";
  return (
    <a
      href={servicesGuide.href}
      download
      data-cursor-label="Download"
      className={`group/btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-full py-3 pr-5 pl-[18px] text-[15px] leading-[1.5] font-medium transition-all duration-300 ease-(--ease-premium) active:scale-[0.97] ${styles} ${className}`}
    >
      {variant !== "light" && <GlowLayers />}
      <Icon name="download" className="size-5 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
      Get the free guide (PDF)
    </a>
  );
}

export default function Services() {
  useSeo({ title: "Logo, Branding, UI/UX & Web Design Services", description: "Logo and brand identity, UI/UX, websites, web apps, website care and pitch decks. Meet in Lagos, Ibadan or Ijebu Ode, or work together remotely from anywhere." });
  return (
    <>
      {/* Header */}
      {/* Full-width wrapper so the glow isn't cut off at the content edge on wide screens */}
      <div className="relative overflow-x-clip">
      <div className="pointer-events-none absolute top-24 left-[max(-160px,calc(50%-880px))] -z-10 h-[360px] w-[520px] animate-glow rounded-full bg-blue-600/40 blur-[140px]" />
      <section className="container-page relative pt-[150px] md:pt-[190px]">
        <PageTitle
          label="Services"
          white="Everything your brand needs."
          grey={
            <>
              From <TypeWords words={["logo", "website", "web app", "pitch deck", "brand"]} /> to launch.
            </>
          }
          intro="Design, Build and Visibility. Everything your brand needs, from the first logo to the day people find you online."
          typeIntro
        />
        <Reveal delay={240} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <DownloadButton className="w-full py-3.5 sm:w-auto sm:py-3" />
          <Button to="/contact" variant="secondary" className="w-full py-3.5 sm:w-auto sm:py-3">
            Start a project
          </Button>
        </Reveal>
      </section>
      </div>

      {/* The three service groups, with what each service includes */}
      <section className="container-page pt-14 md:pt-24">
        <ServiceGroups detailed />
      </section>

      {/* How it works: one card per step with what you bring and what you get */}
      <section className="container-page pt-24 lg:pt-[120px]">
        <ProcessSteps />
      </section>

      {/* What working together feels like */}
      <section className="container-page pt-24 lg:pt-[120px]">
        <WorkingTogether />
        <Reveal className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Button to="/contact">Start a project</Button>
          {site.replyTime && <p className="text-[15px] text-slate-400">I usually reply {site.replyTime}.</p>}
        </Reveal>
      </section>

      {/* Download CTA */}
      <section className="container-page py-24 md:py-32">
        <Reveal className="relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-6 min-[360px]:p-8 md:items-center md:gap-8 md:p-12 md:text-center lg:flex-row lg:justify-between lg:gap-6 lg:text-left">
          <div className="pointer-events-none absolute -right-6 -bottom-[22%] h-[75%] md:-right-10 md:-bottom-[30%] md:h-[125%]">
            <SymbolHairline className="h-full w-auto animate-float-slow" />
          </div>
          <div className="relative max-w-[560px]">
            <h2 className="font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] md:text-[36px]">
              Want the <span className="text-blue-200">full picture?</span>
            </h2>
            <p className="mt-3 leading-[1.6] text-blue-100">
              Download the free guide to see every service step by step and what you get at each phase.
            </p>
          </div>
          <DownloadButton variant="light" className="relative mt-2 w-full shrink-0 py-3.5 text-[13px] whitespace-nowrap min-[360px]:text-[14px] sm:w-auto sm:text-[15px] md:mt-0 md:py-3" />
        </Reveal>
      </section>
    </>
  );
}
