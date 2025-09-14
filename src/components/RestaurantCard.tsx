import { MapPin, Star } from "lucide-react";
import type { Restaurant } from "../types/restaurant";

const googleReviewsUrl = (r:{name:string; neighborhood:string}) =>
  `https://www.google.com/search?q=${encodeURIComponent(`${r.name} reviews ${r.neighborhood} NYC`)}`;

const chipClass = (v: string) => {
  const base = "text-[11px] rounded-full px-2 py-1";
  const map: Record<string,string> = {
    "late night": "bg-violet-200 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200",
    "date night": "bg-rose-200 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200",
    "healthy": "bg-emerald-200 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200",
    "spicy": "bg-amber-200 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200",
    "casual": "bg-sky-200 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200",
    "street food": "bg-amber-200 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200",
    "comfort": "bg-rose-200 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200",
    "omakase": "bg-indigo-200 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200",
  };
  return `${base} ${map[v.toLowerCase()] ?? "bg-sky-200 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200"}`;
};

export default function RestaurantCard({ r }: { r: Restaurant }) {
  return (
    <li className="rounded-2xl border border-white/30 bg-white/90 p-5 shadow-sm hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,.25)] transition-all hover:-translate-y-0.5">
      {/* thin colorful strip */}
      <div className="h-1 w-full rounded bg-gradient-to-r from-rose-400 via-amber-400 to-sky-400 mb-3 opacity-80" />

      <div className="flex items-start justify-between gap-3">
        {/* left column */}
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold tracking-tight truncate">{r.name}</h3>
          <div className="mt-1 text-sm text-neutral-600">
            {[r.cuisine, r.price, r.neighborhood].filter(Boolean).join(" • ")}
          </div>

          {r.vibe?.length ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {r.vibe.map((v) => (
                <span key={v} className={chipClass(v)}>{v}</span>
              ))}
            </div>
          ) : null}
        </div>

        {/* right column → rating + maps */}
        <div className="shrink-0 text-right">
          <a
            href={googleReviewsUrl(r)}
            target="_blank"
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 bg-amber-100 text-amber-800
                       text-sm hover:underline"
          >
            ⭐ {r.rating} <span className="text-[11px]">({r.reviews})</span>
          </a>

          <a
            href={`https://maps.google.com/?daddr=${r.lat},${r.lng}`}
            target="_blank"
            className="mt-2 inline-flex items-center gap-1 text-sky-700 hover:underline"
          >
            📍 Open in Maps
          </a>
        </div>
      </div>
    </li>
  );
}
