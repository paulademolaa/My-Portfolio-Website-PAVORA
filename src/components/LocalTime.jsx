import { useEffect, useState } from "react";
import { site } from "../data/site.js";

const fmt = (date, timeZone) =>
  new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone }).format(date);

// Live clock for the studio, e.g. "9:21 PM in Lagos".
// showYours adds the visitor's own time when it is different.
export default function LocalTime({ showYours = false, className = "" }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);

  const studio = fmt(now, site.timeZone);
  const yours = fmt(now, undefined);

  return (
    <span className={className}>
      <span className="inline-flex items-center gap-2">
        <span className="size-1.5 animate-pulse rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
        <span>
          <span className="tabular-nums">{studio}</span> in {site.city}
        </span>
      </span>
      {showYours && yours !== studio && (
        <span className="block text-slate-500">
          That's <span className="tabular-nums">{yours}</span> where you are.
        </span>
      )}
    </span>
  );
}
