import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import Button from "./Button.jsx";
import Icon from "./Icons.jsx";
import { navLinks } from "../data/site.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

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
          <ul className="hidden items-center gap-[3px] rounded-[11px] border border-ink-800/70 bg-black/70 p-[3px] md:flex">
            {[{ label: "Home", to: "/" }, ...navLinks].map((link) => (
              <li key={link.label}>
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
                </NavLink>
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

          {/* Mobile menu button: two thin lines */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="group grid size-11 cursor-pointer place-items-center md:hidden"
          >
            <span className="flex w-[22px] flex-col items-end gap-[7px]">
              <span className="h-[1.5px] w-full rounded-full bg-white" />
              <span className="h-[1.5px] w-[15px] rounded-full bg-white transition-all duration-300 ease-(--ease-premium) group-hover:w-full" />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile menu: a panel that slides in from the right, the page blurs behind it */}
      <div
        className={`fixed inset-0 z-[64] md:hidden ${open ? "visible" : "invisible delay-500"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 cursor-default bg-ink-950/55 backdrop-blur-md transition-opacity duration-500 ease-(--ease-premium) ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-[84%] max-w-[380px] flex-col bg-[#050a1c] shadow-[-40px_0_80px_-30px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-(--ease-premium) ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mt-3 flex h-[60px] items-center justify-between pr-5 pl-7">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-11 cursor-pointer place-items-center text-white transition-transform duration-300 hover:rotate-90"
            >
              <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>

          <ul className="mt-10 flex flex-col px-7">
            {[{ label: "Home", to: "/" }, ...navLinks].map((link, i) => (
              <li
                key={link.label}
                className={`transition-all duration-700 ease-(--ease-premium) ${
                  open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${140 + i * 50}ms` : "0ms" }}
              >
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 py-[15px] text-[20px] leading-[1.2] font-normal tracking-[-0.01em] transition-colors duration-300 ${
                      isActive && !link.to.includes("#") ? "text-white" : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && !link.to.includes("#") && <span className="size-1.5 rounded-full bg-blue-500" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div
            className={`mt-10 px-7 transition-all duration-700 ease-(--ease-premium) ${
              open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
            }`}
            style={{ transitionDelay: open ? "460ms" : "0ms" }}
          >
            <Button to="/contact">Start a project</Button>
          </div>
        </div>
      </div>
    </>
  );
}
