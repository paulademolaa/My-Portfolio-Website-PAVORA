import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import Button from "./Button.jsx";
import Icon from "./Icons.jsx";
import { navLinks, site } from "../data/site.js";
import ServiceIcon from "./ServiceIcon.jsx";
import { serviceGroups, servicesGuide } from "../data/content.js";

// Mobile menu: small caption on the right of each link, and the word on the
// cursor tag that pops up when a link is touched or hovered
const menuMeta = {
  Home: { caption: "Start here", tag: "Start" },
  Work: { caption: `Selected projects`, tag: "Portfolio" },
  Services: { caption: "", tag: "Brand & web" },
  About: { caption: "The studio", tag: "Paul" },
  FAQ: { caption: "Questions", tag: "Answers" },
  Contact: { caption: "Start a project", tag: "Let's talk" },
};
const serviceLinks = [
  { title: "Design", text: "Logo, UI/UX and pitch decks", color: "#2563EB" },
  { title: "Build", text: "Websites, web apps, care & security", color: "#60A5FA" },
  { title: "Visibility", text: "Brand strategy, flyers and ads", color: "#DBEAFE" },
];

// Figma-style cursor with a name tag
function CursorTag({ label, here = false, className = "" }) {
  return (
    <span className={`pointer-events-none flex items-start ${className}`} aria-hidden="true">
      <svg viewBox="0 0 12 12" className={`size-3 ${here ? "text-[#DBEAFE]" : "text-blue-500"}`}>
        <path d="M1 1L11 5L6.5 6.5L5 11L1 1Z" fill="currentColor" />
      </svg>
      <span
        className={`mt-2.5 -ml-0.5 rounded-[5px] px-1.5 py-0.5 text-[11px] leading-none font-medium whitespace-nowrap ${
          here ? "bg-[#DBEAFE] text-ink-950" : "bg-blue-600 text-white"
        }`}
      >
        {label}
      </span>
    </span>
  );
}

// Desktop dropdown under "Services": the three groups with their services,
// plus a way into the process and the free guide.
function ServicesPanel({ hidden, onPick }) {
  return (
    <div
      className={`absolute top-full left-1/2 z-10 w-[min(900px,calc(100vw-48px))] -translate-x-1/2 pt-3 transition-all duration-300 ease-(--ease-premium) ${
        hidden
          ? "pointer-events-none invisible translate-y-2 opacity-0"
          : "pointer-events-none invisible translate-y-2 opacity-0 group-focus-within/svc:pointer-events-auto group-focus-within/svc:visible group-focus-within/svc:translate-y-0 group-focus-within/svc:opacity-100 group-hover/svc:pointer-events-auto group-hover/svc:visible group-hover/svc:translate-y-0 group-hover/svc:opacity-100"
      }`}
    >
      <div className="grid grid-cols-[1fr_1fr_1fr_220px] gap-2 rounded-[20px] border border-white/10 bg-[#081028] p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        {serviceGroups.map((group) => (
          <div key={group.title} className="rounded-[14px] p-4">
            <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase">
              <span className="text-blue-400 tabular-nums">{group.number}</span>
              {group.title}
            </p>
            <p className="mt-1.5 text-[13px] leading-[1.4] text-slate-500">{group.line}</p>
            <ul className="mt-3 flex flex-col gap-0.5">
              {group.services.map((sv) => (
                <li key={sv.title}>
                  <Link
                    to="/services"
                    onClick={onPick}
                    className="group/item -mx-2 flex items-center gap-3 rounded-[10px] px-2 py-2 transition-colors duration-200 hover:bg-white/[0.05]"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-blue-600/15 text-blue-400 transition-all duration-300 group-hover/item:bg-blue-600 group-hover/item:text-white">
                      <ServiceIcon name={sv.icon} className="size-4" />
                    </span>
                    <span className="text-[14px] leading-[1.3] font-medium text-slate-200 transition-colors group-hover/item:text-white">
                      {sv.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col justify-between rounded-[14px] border border-white/[0.06] bg-white/[0.03] p-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase">Not sure yet?</p>
            <p className="mt-2 font-display text-[18px] leading-[1.25] font-semibold text-white">See how a project runs, step by step.</p>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              to="/services#process"
              onClick={onPick}
              className="flex items-center justify-between rounded-[10px] bg-blue-600 px-3 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-500"
            >
              How it works
              <Icon name="arrow-up-right" className="size-4" />
            </Link>
            <a
              href={servicesGuide.href}
              download
              onClick={onPick}
              className="flex items-center justify-between rounded-[10px] border border-white/10 px-3 py-2.5 text-[13px] font-medium text-slate-200 transition-colors hover:bg-white/[0.05]"
            >
              Free guide (PDF)
              <Icon name="download" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  // /preview/menu (or ?menu=open on any page) shows the phone menu already open, for design captures
  const [open, setOpen] = useState(
    () =>
      typeof window !== "undefined" &&
      (window.location.pathname.startsWith("/preview/menu") ||
        new URLSearchParams(window.location.search).get("menu") === "open")
  );
  const firstRoute = useRef(true);
  // On /preview/menu the open menu sits in the page (not floating) so design import tools can capture it
  const previewMenu = typeof window !== "undefined" && window.location.pathname.startsWith("/preview/menu");
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  // desktop Services dropdown: hide it for a moment after a link inside is clicked
  const [megaHidden, setMegaHidden] = useState(false);
  const closeMega = () => {
    setMegaHidden(true);
    setTimeout(() => setMegaHidden(false), 600);
  };
  // which menu link is being touched or hovered (phones have no hover, so touch drives it)
  const [hot, setHot] = useState(null);
  const closeRef = useRef(null);
  const location = useLocation();

  // Add a blurred background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the page changes
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    setOpen(false);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) {
      setServicesOpen(false);
      setHot(null);
    }
  }, [open]);

  // Stop the page scrolling behind the open mobile menu, close it with Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Top bar. Phones: a floating rounded bar set in from the edges (like The Profixr).
          Desktop: full-width bar with tab-style links in the middle (like Orenza). */}
      <header
        className={`fixed inset-x-3 top-3 z-50 rounded-full border backdrop-blur-[18px] transition-colors duration-500 ease-(--ease-premium) md:inset-x-0 md:top-0 md:rounded-none md:border-x-0 md:border-t-0 ${
          scrolled
            ? "border-white/10 bg-ink-900/85 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.8)] md:border-ink-800/80 md:bg-ink-950/80 md:shadow-none"
            : "border-white/[0.07] bg-ink-900/55 md:border-transparent md:bg-ink-950/40"
        }`}
      >
        <nav className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between pr-2 pl-4 md:grid md:h-[78px] md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-6">
          <Logo />

          {/* Desktop links, shown as tabs */}
          <ul className="relative hidden items-center gap-[3px] rounded-[11px] border border-ink-800/70 bg-black/70 p-[3px] md:flex">
            {[{ label: "Home", to: "/" }, ...navLinks].map((link) => (
              <li key={link.label} className={link.label === "Services" ? "group/svc" : undefined}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `flex h-10 items-center rounded-[8px] px-4 text-[15px] leading-none font-medium tracking-[-0.01em] transition-colors duration-300 ease-(--ease-premium) lg:px-5 ${
                      isActive && !link.to.includes("#")
                        ? "bg-white text-ink-950"
                        : "bg-ink-900 text-slate-300 hover:bg-ink-800 hover:text-white"
                    }`
                  }
                >
                  {link.label}
                  {link.label === "Services" && (
                    <svg viewBox="0 0 24 24" className="ml-1.5 size-3.5 transition-transform duration-300 group-hover/svc:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  )}
                </NavLink>
                {link.label === "Services" && <ServicesPanel hidden={megaHidden} onPick={closeMega} />}
              </li>
            ))}
          </ul>

          <div className="hidden justify-self-end md:block">
            <Link
              to="/contact"
              className="group flex h-[42px] items-center gap-2.5 rounded-[9px] bg-white pr-[18px] pl-4 text-[13px] font-medium tracking-[0.04em] text-ink-950 uppercase transition-all duration-300 ease-(--ease-premium) hover:bg-blue-100 active:scale-[0.97]"
            >
              <span className="size-1.5 rounded-full bg-blue-600 transition-transform duration-300 group-hover:scale-150" />
              Start a project
            </Link>
          </div>

          {/* Mobile menu button: MENU and a round blue icon */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="group flex h-11 cursor-pointer items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] pr-1.5 pl-4 text-[12px] font-medium tracking-[0.16em] text-white uppercase md:hidden"
          >
            Menu
            <span className="grid size-8 place-items-center rounded-full bg-blue-600 shadow-[0_0_16px_rgba(37,99,235,0.6)] transition-transform duration-300 ease-(--ease-premium) group-hover:scale-110">
              <span className="flex w-[14px] flex-col items-end gap-[4px]">
                <span className="h-[1.5px] w-full rounded-full bg-white" />
                <span className="h-[1.5px] w-[9px] rounded-full bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile menu: full screen. Big numbered links rise in while the lines draw across.
          Touching a link turns it blue, slides it over and shows a cursor tag. */}
      <div
        className={`z-[68] flex flex-col bg-[#050a1c] md:hidden ${
          previewMenu
            ? "absolute inset-x-0 top-0 h-[844px] visible"
            : `fixed inset-0 transition-[clip-path,visibility] duration-700 ease-(--ease-premium) ${
                open ? "visible [clip-path:inset(0_0_0_0_round_0px)]" : "invisible [clip-path:inset(0_0_100%_0_round_28px)]"
              }`
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        {/* faint dot grid + glow */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(148,163,184,0.18)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[300px] w-[420px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

        {/* Same bar as the header, with CLOSE in place of MENU */}
        <div className="relative mx-3 mt-3 flex h-[60px] shrink-0 items-center justify-between rounded-full border border-white/10 bg-ink-900/85 pr-2 pl-4">
          <Logo />
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="group flex h-11 cursor-pointer items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] pr-1.5 pl-4 text-[12px] font-medium tracking-[0.16em] text-white uppercase"
          >
            Close
            <span className="grid size-8 place-items-center rounded-full bg-blue-600 shadow-[0_0_16px_rgba(37,99,235,0.6)]">
              <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-300 group-hover:rotate-90" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </span>
          </button>
        </div>

        <div className="relative flex flex-1 flex-col overflow-y-auto overscroll-contain px-5 pt-7 pb-8">
          <p
            className={`flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] text-slate-500 uppercase transition-opacity duration-700 ${open ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: open ? "150ms" : "0ms" }}
          >
            <span className="size-2 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
            Navigate
          </p>

          <ul className="mt-auto pt-8">
            {[{ label: "Home", to: "/" }, ...navLinks].map((link, i) => {
              const meta = menuMeta[link.label] || {};
              const isServices = link.label === "Services";
              return (
                <li key={link.label} className="relative">
                  {/* divider that draws across */}
                  <span
                    className={`absolute inset-x-0 top-0 h-px origin-left bg-white/[0.1] transition-transform duration-[900ms] ease-(--ease-premium) ${open ? "scale-x-100" : "scale-x-0"}`}
                    style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                  />
                  <div className="flex items-center">
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      onPointerEnter={() => setHot(i)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && setHot(null)}
                      onTouchStart={() => setHot(i)}
                      onFocus={() => setHot(i)}
                      onBlur={() => setHot(null)}
                      className="relative flex min-w-0 flex-1 items-start gap-4 py-3"
                    >
                      {({ isActive }) => {
                        const lit = hot === i;
                        return (
                        <>
                          <span
                            className={`mt-2.5 w-5 shrink-0 text-[12px] font-medium tabular-nums transition-colors duration-300 ${
                              isActive || lit ? "text-blue-400" : "text-slate-500"
                            }`}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="relative flex shrink-0 items-start">
                            {/* the word rises out of a mask */}
                            <span className="block overflow-hidden pr-4 pb-1">
                              <span
                                className={`block transition-transform duration-[900ms] ease-(--ease-premium) ${open ? "translate-y-0" : "translate-y-[110%]"}`}
                                style={{ transitionDelay: open ? `${180 + i * 70}ms` : "0ms" }}
                              >
                                <span
                                  className={`block font-display text-[38px] leading-[1.05] font-semibold tracking-[-0.035em] transition-all duration-500 ease-(--ease-premium) min-[380px]:text-[42px] min-[420px]:text-[48px] ${
                                    lit ? "translate-x-3 text-blue-400" : isActive ? "text-white" : "text-slate-100"
                                  }`}
                                >
                                  {link.label}
                                </span>
                              </span>
                            </span>
                            {/* cursor tag: "You are here" on this page, the link's own word on touch */}
                            {isActive ? (
                              <CursorTag
                                label="You are here"
                                here
                                className={`absolute top-[26px] left-full -ml-2.5 transition-all duration-500 ease-(--ease-premium) ${lit ? "translate-x-3" : ""} ${open ? "opacity-100" : "opacity-0"}`}
                              />
                            ) : (
                              <CursorTag
                                label={meta.tag}
                                className={`absolute top-[26px] left-full -ml-2.5 origin-top-left transition-all duration-300 ease-(--ease-premium) ${
                                  lit ? "translate-x-3 translate-y-0 scale-100 opacity-100" : "translate-y-1 scale-90 opacity-0"
                                }`}
                              />
                            )}
                          </span>
                          {meta.caption && (
                            <span
                              className={`mt-auto mb-2.5 ml-auto max-w-[120px] pl-2 text-right text-[10px] leading-[1.4] font-medium tracking-[0.16em] text-slate-500 uppercase transition-opacity duration-700 ${open ? "opacity-100" : "opacity-0"}`}
                              style={{ transitionDelay: open ? `${300 + i * 70}ms` : "0ms" }}
                            >
                              {meta.caption}
                            </span>
                          )}
                        </>
                        );
                      }}
                    </NavLink>
                    {isServices && (
                      <button
                        type="button"
                        onClick={() => setServicesOpen((v) => !v)}
                        aria-expanded={servicesOpen}
                        aria-label={servicesOpen ? "Hide services" : "Show services"}
                        className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border transition-all duration-500 ease-(--ease-premium) ${
                          servicesOpen ? "border-white bg-white text-ink-950" : "border-white/15 bg-white/[0.03] text-white"
                        } ${open ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
                        style={{ transitionDelay: open ? "320ms" : "0ms" }}
                      >
                        <svg viewBox="0 0 24 24" className={`size-4 transition-transform duration-500 ease-(--ease-premium) ${servicesOpen ? "rotate-45" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </button>
                    )}
                  </div>
                  {isServices && (
                    <div className={`grid transition-[grid-template-rows] duration-500 ease-(--ease-premium) ${servicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <ul className="overflow-hidden">
                        {serviceLinks.map((sv, k) => (
                          <li
                            key={sv.title}
                            className={`transition-all duration-500 ease-(--ease-premium) ${servicesOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
                            style={{ transitionDelay: servicesOpen ? `${80 + k * 60}ms` : "0ms" }}
                          >
                            <Link to="/services" className="flex items-start gap-3 py-2.5 pl-9 first:pt-1">
                              <span className="mt-[7px] size-2 shrink-0 rounded-[2px]" style={{ background: sv.color }} />
                              <span className="flex flex-col">
                                <span className="text-[17px] font-medium text-white">{sv.title}</span>
                                <span className="text-[14px] text-slate-500">{sv.text}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                        <li className="h-3" />
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <span
            className={`h-px origin-left bg-white/[0.1] transition-transform duration-[900ms] ease-(--ease-premium) ${open ? "scale-x-100" : "scale-x-0"}`}
            style={{ transitionDelay: open ? "540ms" : "0ms" }}
          />

          <div
            className={`mt-7 flex flex-col items-start gap-5 min-[380px]:flex-row min-[380px]:items-center min-[380px]:justify-between min-[380px]:gap-4 transition-all duration-700 ease-(--ease-premium) ${
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: open ? "600ms" : "0ms" }}
          >
            <Button to="/contact" icon="arrow-up-right" className="shrink-0">
              Start a project
            </Button>
            <div className="flex min-w-0 flex-col gap-1 min-[380px]:items-end min-[380px]:text-right">
              <span className="text-[10px] font-medium tracking-[0.16em] text-slate-500 uppercase">Say hello</span>
              <a href={`mailto:${site.email}`} className="max-w-full truncate text-[13px] font-medium text-white transition-colors hover:text-blue-400">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
