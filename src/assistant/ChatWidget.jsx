import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Symbol } from "../components/Logo.jsx";
import Icon from "../components/Icons.jsx";
import ChatPanel from "./ChatPanel.jsx";


export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const { pathname } = useLocation();

  
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("pavora-teaser") === "1";
    } catch {
      
    }
    if (seen) return;
    const t = setTimeout(() => setTeaser(true), 6000);
    return () => clearTimeout(t);
  }, []);

  const hideTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem("pavora-teaser", "1");
    } catch {
      
    }
  };

  const openChat = () => {
    hideTeaser();
    setOpen(true);
  };

  
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  
  if (pathname === "/faq") return null;

  return (
    <>
      {/* Chat window */}
      <div
        role="dialog"
        aria-label="PAVORA Assistant"
        aria-hidden={!open}
        className={`fixed z-[70] origin-bottom-right transition-all duration-500 ease-(--ease-premium) max-sm:inset-0 sm:right-6 sm:bottom-24 sm:h-[min(640px,calc(100vh-8rem))] sm:w-[400px] ${
          open ? "visible scale-100 opacity-100" : "invisible pointer-events-none scale-90 opacity-0 sm:translate-y-4"
        }`}
      >
        <ChatPanel
          storageKey="pavora-assistant"
          onClose={() => setOpen(false)}
          onNavigate={() => setOpen(false)}
          className="h-full border-ink-700 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:border"
        />
      </div>

      {/* "Questions?" teaser bubble */}
      {teaser && !open && (
        <div className="animate-fade-in fixed right-4 bottom-[88px] z-[65] sm:right-6 sm:bottom-24 flex max-w-[260px] items-start gap-2 rounded-2xl rounded-br-md border border-ink-700 bg-ink-900 p-3.5 shadow-2xl">
          <button type="button" onClick={openChat} className="cursor-pointer text-left text-[13px] leading-relaxed text-slate-200">
            Questions about working with Paul? <span className="font-medium text-white">Ask PAVORA anything.</span>
          </button>
          <button type="button" onClick={hideTeaser} aria-label="Dismiss" className="cursor-pointer text-slate-500 hover:text-white">
            <Icon name="close" className="size-4" />
          </button>
        </div>
      )}

      {/* Launcher: "Ask PAVORA" pill */}
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label={open ? "Close chat" : "Ask PAVORA, the studio assistant"}
        className={`group fixed right-4 bottom-4 z-[66] flex h-[58px] cursor-pointer items-center gap-3 rounded-full border border-blue-500/35 bg-ink-950/90 py-[6px] pr-5 pl-[6px] shadow-[0_14px_44px_-14px_rgba(37,99,235,0.75)] backdrop-blur-md transition-all duration-500 ease-(--ease-premium) hover:border-blue-400/60 active:scale-[0.97] sm:right-6 sm:bottom-6 ${
          open ? "max-sm:hidden" : ""
        }`}
      >
        <span className="relative grid size-[44px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-blue-800 shadow-[0_0_24px_-4px_rgba(59,130,246,0.8)] transition-transform duration-500 ease-(--ease-premium) group-hover:scale-105">
          <span className={`transition-all duration-500 ${open ? "rotate-90 scale-0 opacity-0" : "scale-100 opacity-100"}`}>
            <Symbol color="#FFFFFF" className="h-5 w-auto" />
          </span>
          <span className={`absolute transition-all duration-500 ${open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}>
            <Icon name="close" className="size-5 text-white" />
          </span>
        </span>
        <span className="text-[16px] leading-none font-normal tracking-[-0.01em] whitespace-nowrap text-white">
          {open ? "Close" : "Ask PAVORA"}
        </span>
      </button>
    </>
  );
}
