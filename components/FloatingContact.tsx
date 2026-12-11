import { site } from "@/lib/site";
import type { Dict } from "@/lib/dict";

export default function FloatingContact({ t }: { t: Dict["float"] }) {
  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-3">
      <a href={site.zalo} target="_blank" rel="noopener noreferrer" aria-label={t.zalo}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#0068ff] text-sm font-extrabold text-white shadow-lg ring-4 ring-[#0068ff]/20 transition hover:scale-105">
        Zalo
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded bg-navy-950 px-3 py-1.5 text-xs font-medium opacity-0 transition group-hover:opacity-100">{t.zalo}</span>
      </a>
      <a href={site.hotlineHref} aria-label={t.call}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-amber-brand text-navy-950 shadow-lg transition hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-amber-brand/40" />
        <svg className="relative" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded bg-navy-950 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">{site.hotline}</span>
      </a>
    </div>
  );
}
