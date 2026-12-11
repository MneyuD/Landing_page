import { clients, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

/**
 * Tường đối tác kẻ ô kiến trúc Thụy Sĩ (Swiss Hairline Grid):
 * - Khác hoàn toàn băng chạy ngang của V1 và tab lọc của V2
 * - Toàn bộ 20 đối tác hiển thị sắc nét trong lưới ô 1px trên nền trắng sạch
 */
export default function V3Partners({ t, locale }: { t: Dict; locale: Locale }) {
  const labelOf = (c: (typeof clients)[number]) => (locale === "zh" && c.zh ? c.zh : c.name);

  return (
    <section id="doi-tac-v3" className="scroll-mt-16 border-b border-ink/10 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#1a75bc]">
              <span className="h-[2px] w-6 bg-[#1a75bc]" />
              {t.v3.partnersEyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              {t.v3.partnersTitle}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-500">
            {t.clients.groups.map((g, idx) => (
              <span key={g} className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${["bg-[#f28a2e]", "bg-[#1a75bc]", "bg-[#e5232a]"][idx]}`} />
                {g}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 border-l border-t border-ink/10 sm:grid-cols-4 lg:grid-cols-5">
          {clients.map((c) => (
            <div
              key={c.name}
              title={labelOf(c)}
              className="group flex h-32 flex-col items-center justify-center border-b border-r border-ink/10 bg-white p-5 transition duration-250 hover:bg-[#f6f5f1]"
            >
              <div className="flex h-12 w-full items-center justify-center">
                {c.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/images/doi-tac/${c.logo}`}
                    alt={labelOf(c)}
                    loading="lazy"
                    className="max-h-11 max-w-[130px] object-contain grayscale-[35%] transition duration-300 group-hover:scale-105 group-hover:grayscale-0"
                  />
                ) : (
                  <span className="text-center text-sm font-extrabold leading-tight text-ink">
                    {labelOf(c)}
                  </span>
                )}
              </div>
              {c.logo && (
                <span className="mt-2.5 max-w-full truncate text-[11px] font-semibold text-slate-400 transition group-hover:text-ink">
                  {labelOf(c)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
