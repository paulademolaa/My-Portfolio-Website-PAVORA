import { useState } from "react";
import PageTitle from "../components/PageTitle.jsx";
import WorkStack from "../components/WorkStack.jsx";
import Reveal from "../components/Reveal.jsx";
import { projects } from "../data/projects.js";
import { useSeo } from "../components/Seo.jsx";
import { TypeWords } from "../components/Typing.jsx";

// Filter names. Each project's "category" in src/data/projects.js must match one.
const filters = [
  "All",
  "Product Design",
  "Brand Identity",
  "Graphic Design",
  "Presentations",
  "Web Development",
];

export default function Work() {
  useSeo({ title: "Portfolio: Branding, UI/UX & Website Projects", description: "Brand identities, SaaS dashboards, websites, mobile apps and pitch decks designed by Paul Ademola at PAVORA for startups in Nigeria and worldwide." });
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => [].concat(p.category).includes(active));

  return (
    <div className="container-page pt-[150px] pb-28 md:pt-[190px] lg:pb-40">
      <PageTitle
        label="Selected work"
        white="Brands, sites and apps."
        grey={
          <>
            Built to <TypeWords words={["stand out.", "be remembered.", "grow with you."]} />
          </>
        }
        count={String(projects.length).padStart(2, "0")}
        intro="Brand identities, website and app designs in Figma, developed websites and pitch decks for clients worldwide."
        typeIntro
      />

      {/* Filter chips */}
      <Reveal delay={200} className="mt-10 mb-10 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={`cursor-pointer rounded-full border px-[18px] py-2.5 text-sm leading-[1.5] font-medium transition-all duration-300 ease-(--ease-premium) active:scale-95 ${
              active === filter
                ? "border-white bg-white text-ink-950"
                : "border-ink-700 text-slate-400 hover:bg-ink-800 hover:text-white"
            }`}
          >
            {filter}
          </button>
        ))}
      </Reveal>

      {/* key={active} replays the card animation when the filter changes */}
      <div key={active}>
        <WorkStack projects={shown} />
      </div>

      {shown.length === 0 && (
        <p className="py-20 text-center text-slate-400">
          No projects in this category yet. Check back soon.
        </p>
      )}
    </div>
  );
}
