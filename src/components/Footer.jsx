import { Link } from "react-router-dom";
import Logo, { SYMBOL_PATHS, WORDMARK_PATHS } from "./Logo.jsx";
import Button from "./Button.jsx";
import Icon from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import { navLinks, site, socialLinks } from "../data/site.js";
import { serviceGroups } from "../data/content.js";
import LocalTime from "./LocalTime.jsx";

// Words that slide across the top of the footer — edit freely
const MARQUEE = ["Designed with vision", "Built for impact", "Brand identity", "UI/UX design", "Website development"];

// Round social icon button
export function SocialButton({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink-800 text-slate-400 transition-all duration-300 ease-(--ease-premium) hover:-translate-y-1 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
    >
      <Icon name={icon} />
    </a>
  );
}

function Column({ title, children, className = "" }) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <p className="text-xs font-medium tracking-[0.12em] text-slate-500 uppercase">{title}</p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

const linkClass = "w-fit leading-[1.5] text-slate-200 transition-all duration-300 hover:translate-x-1 hover:text-white";
const subLinkClass = "w-fit text-[14px] leading-[1.5] text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white";
const smallLabel = "text-[11px] font-medium tracking-[0.14em] text-slate-500 uppercase";

// The two big panels at the top of the footer card (Orenza style)
function Panel({ to, word, text, className = "" }) {
  return (
    <Link
      to={to}
      className={`group relative flex min-h-[220px] flex-col justify-between gap-10 p-6 transition-colors duration-500 ease-(--ease-premium) hover:bg-ink-800/60 md:min-h-[320px] md:p-8 ${className}`}
    >
      <span className="font-display text-[56px] leading-[0.9] font-semibold tracking-[-0.03em] text-slate-500 uppercase transition-colors duration-500 group-hover:text-white md:text-[96px]">
        {word}
      </span>
      <span className="flex items-end justify-between gap-6">
        <span className="max-w-[300px] leading-[1.6] text-slate-400">{text}</span>
        <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-ink-700 transition-all duration-500 ease-(--ease-premium) group-hover:border-white group-hover:bg-white">
          <span className="size-1.5 rounded-full bg-white transition-all duration-500 group-hover:opacity-0" />
          <Icon
            name="arrow-up-right"
            className="absolute inset-0 m-auto size-5 text-ink-950 opacity-0 transition-all duration-500 group-hover:opacity-100"
          />
        </span>
      </span>
    </Link>
  );
}

// Small PAVORA symbol used between the sliding words
function Divider() {
  return (
    <svg viewBox="0 0 132 160" className="h-[0.7em] w-auto shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="footer-sym" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#1E40AF" />
        </linearGradient>
      </defs>
      {SYMBOL_PATHS.map((d) => (
        <path key={d} d={d} fill="url(#footer-sym)" />
      ))}
    </svg>
  );
}

export default function Footer() {

  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16">
      {MARQUEE.map((word) => (
        <span key={word} className="flex items-center gap-10 md:gap-16">
          <span className="bg-gradient-to-r from-blue-800 via-blue-500 to-slate-300 bg-clip-text whitespace-nowrap text-transparent">
            {word}
          </span>
          <Divider />
        </span>
      ))}
    </div>
  );

  return (
    <footer className="relative overflow-hidden bg-ink-950">
      {/* Big sliding words */}
      <div
        className="border-t border-ink-900 py-16 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] md:py-24"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee-slow font-display text-[64px] leading-none font-semibold tracking-[-0.03em] uppercase md:text-[136px]">
          {row}
          {row}
        </div>
      </div>

      {/* Footer card (Orenza style) */}
      <div className="px-3 pb-3 md:px-4 md:pb-4">
        <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[14px] border border-ink-800 bg-ink-900">
          {/* Two big panels */}
          <div className="grid border-b border-ink-800 md:grid-cols-2">
            <Panel
              to="/work"
              word="Work"
              text="A selection of brands, websites, apps and pitch decks."
              className="border-b border-ink-800 md:border-r md:border-b-0"
            />
            <Panel to="/contact" word="Contact" text="Have a project in mind? Tell me what you're building." />
          </div>

          {/* Brand, navigation and contact */}
          <div className="grid gap-12 px-6 py-12 sm:grid-cols-2 md:px-8 md:py-14 lg:grid-cols-[1.25fr_0.8fr_1.25fr_auto] lg:gap-10">
            <Reveal className="flex max-w-[340px] flex-col gap-5 sm:col-span-2 lg:col-span-1">
              <Logo />
              <p className="text-[16px] leading-[1.6] text-slate-400">
                Designed with vision.
                <br />
                Built for impact.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <Column title="Navigation">
                <Link to="/" className={linkClass}>
                  Home
                </Link>
                <Link to="/services" className={linkClass}>
                  Services
                </Link>
                <div className="-mt-0.5 mb-0.5 flex flex-col gap-2 border-l border-white/10 pl-4">
                  {serviceGroups.map((group) => (
                    <Link key={group.title} to="/services" className={subLinkClass}>
                      {group.title}
                    </Link>
                  ))}
                </div>
                <Link to="/services#process" className={linkClass}>
                  Process
                </Link>
                {navLinks
                  .filter((link) => link.label !== "Services")
                  .map((link) => (
                    <Link key={link.label} to={link.to} className={linkClass}>
                      {link.label}
                    </Link>
                  ))}
              </Column>
            </Reveal>

            <Reveal delay={180}>
              <Column title="Contact">
                {site.email && (
                  <div className="flex flex-col gap-1">
                    <span className={smallLabel}>Email</span>
                    <a href={`mailto:${site.email}`} className="w-fit text-[16px] font-medium break-all text-white transition-colors hover:text-blue-400">
                      {site.email}
                    </a>
                  </div>
                )}
                <div className="mt-2 flex flex-col gap-1">
                  <span className={smallLabel}>Location</span>
                  <span className="text-[16px] font-medium text-white">Lagos, Ibadan & Ijebu Ode, Nigeria</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Button to="/contact">Start a Project</Button>
                  <Button href={site.links.upwork} variant="secondary" icon="arrow-up-right">
                    Hire Me on Upwork
                  </Button>
                </div>
              </Column>
            </Reveal>

            <Reveal delay={260}>
              <Column title="Social">
                <div className="flex gap-2.5">
                  {socialLinks.map((sl) => (
                    <SocialButton key={sl.label} href={sl.href} icon={sl.icon} label={`PAVORA on ${sl.label}`} />
                  ))}
                </div>
              </Column>
            </Reveal>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col gap-4 border-t border-ink-800 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div className="flex flex-col gap-2 text-sm text-slate-500 md:flex-row md:items-center md:gap-6">
              <p>
                © {new Date().getFullYear()} {site.brand} by {site.name}. All rights reserved.
              </p>
              <LocalTime className="text-slate-400" />
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              Back to top
              <Icon name="arrow-up" className="size-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>

          {/* Giant outline logo with a light that keeps running round every line */}
          <div className="flex items-end gap-[4%] px-6 pt-6 pb-8 md:px-8 md:pb-10" aria-hidden="true">
            <svg viewBox="-1 -1 134 162" className="logo-glow h-auto w-[14%] shrink-0" fill="none">
              {SYMBOL_PATHS.map((d) => (
                <path key={d} d={d} fill="#0B1226" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="1" />
              ))}
              {SYMBOL_PATHS.map((d, i) => (
                <path key={`l${d}`} d={d} pathLength="1000" className="logo-light" style={{ "--i": i }} />
              ))}
            </svg>
            <svg viewBox="-2 -2 572 104" className="logo-glow h-auto min-w-0 flex-1" fill="none">
              {WORDMARK_PATHS.map((d) => (
                <path
                  key={d}
                  d={d}
                  fill="#0B1226"
                  fillRule="evenodd"
                  stroke="#2563EB"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {WORDMARK_PATHS.map((d, i) => (
                <path
                  key={`l${d}`}
                  d={d}
                  pathLength="1000"
                  className="logo-light"
                  style={{ "--i": i + 1 }}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
