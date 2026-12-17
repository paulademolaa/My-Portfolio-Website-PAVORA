import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import Button from "./Button.jsx";
import Icon from "./Icons.jsx";
import { navLinks } from "../data/site.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  // Stop the page scrolling behind the open mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      {/* Top bar: logo, tab-style links in the middle, button on the right (like Orenza) */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-[18px] transition-colors duration-500 ease-(--ease-premium) ${
          scrolled ? "border-ink-800/80 bg-ink-950/80" : "border-transparent bg-ink-950/40"
        }`}
      >
        <nav className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between px-5 md:grid md:h-[78px] md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-6">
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
              className="group flex h-[42px] items-center gap-2.5 rounded-[9px] bg-white pr-[18px] pl-4 text-[13px] font-semibold tracking-[0.04em] text-ink-950 uppercase transition-all duration-300 ease-(--ease-premium) hover:bg-blue-100 active:scale-[0.97]"
            >
              <span className="size-1.5 rounded-full bg-blue-600 transition-transform duration-300 group-hover:scale-150" />
              Start a project
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-ink-800 transition-colors duration-300 hover:bg-ink-700 md:hidden"
          >
            <Icon name="menu" />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-ink-950 px-5 pt-[18px] pb-10 transition-all duration-500 ease-(--ease-premium) md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-ink-800 transition-transform duration-300 hover:rotate-90"
          >
            <Icon name="close" />
          </button>
        </div>

        <ul className="mt-14 flex flex-col gap-3">
          {[{ label: "Home", to: "/" }, ...navLinks].map((link, i) => (
            <li
              key={link.label}
              className={`transition-all duration-700 ease-(--ease-premium) ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              <Link
                to={link.to}
                className="font-display text-[32px] leading-[1.2] font-medium text-white transition-colors hover:text-blue-500"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <Button to="/contact" className="w-full">
            Let's talk
          </Button>
        </div>
      </div>
    </>
  );
}
