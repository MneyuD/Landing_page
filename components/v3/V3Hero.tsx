"use client";
import type { Dict } from "@/lib/dict";

export type V3Photo = { src: string; caption: string };

/**
 * Màn mở đầu V3 — Bố cục Biên tập Thụy Sĩ nền sáng + Tường 3 cột ảnh cuộn dọc ngược chiều:
 * - Cột 1 & 3 tự động trượt lên, Cột 2 tự động trượt xuống liên tục với ảnh chuẩn HD 1600px
 * - Rê chuột vào bất kỳ cột nào để tạm dừng cột đó và bấm xem ảnh lớn
 */
export default function V3Hero({
  t,
  col1,
  col2,
  col3,
  onOpenPhoto,
}: {
  t: Dict;
  col1: V3Photo[];
  col2: V3Photo[];
  col3: V3Photo[];
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const renderColumn = (photos: V3Photo[], anim: string, hideMobile = false) => (
    <div className={`relative h-full overflow-hidden ${hideMobile ? "hidden sm:block" : ""}`}>
      <div
        className="v3-motion flex flex-col gap-3.5 will-change-transform hover:[animation-play-state:paused]"
        style={{ animation: anim }}
      >
        {[...photos, ...photos].map((ph, i) => (
          <button
            key={`${ph.src}-${i}`}
            type="button"
            onClick={(e) => onOpenPhoto(ph.src, e.currentTarget.getBoundingClientRect())}
            aria-label={ph.caption}
            className="group relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl border border-ink/10 bg-[#f4f3ef] text-left shadow-[0_10px_28px_rgba(11,37,69,.08)] transition duration-300 hover:border-amber-brand"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ph.src}
              alt={ph.caption}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="line-clamp-2 text-xs font-semibold text-white">{ph.caption}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section id="top" className="relative overflow-hidden border-b border-ink/10 bg-white">
      <div className="mx-auto grid max-w-[1440px] items-stretch lg:grid-cols-12">
        {/* Cột trái (5/12): Chữ biên tập nền sáng sắc nét + chỉ số chia ô kẻ mảnh */}
        <div className="flex flex-col justify-between px-5 py-12 sm:px-8 lg:col-span-5 lg:border-r lg:border-ink/10 lg:py-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-[#f6f5f2] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-ink">
              <span className="h-2 w-2 rounded-full bg-[#e5232a]" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="mt-7 text-3xl font-extrabold leading-[1.2] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[44px] xl:text-[48px]">
              <span className="block lg:whitespace-nowrap">{t.hero.title[0]}</span>
              <span className="block text-[#1a75bc] lg:whitespace-nowrap">{t.hero.title[1]}</span>
              <span className="block lg:whitespace-nowrap">{t.hero.title[2]}</span>
            </h1>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-slate-600 md:text-base">
              {t.hero.desc}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#bao-gia"
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#e5232a]"
              >
                {t.hero.primary}
                <span aria-hidden>→</span>
              </a>
              <a
                href="#so-sanh-v3"
                className="inline-flex items-center gap-2 rounded-xl border border-ink/15 bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:border-ink hover:bg-[#f6f5f2]"
              >
                {t.hero.secondary}
              </a>
            </div>
          </div>

          {/* 3 chỉ số chia rãnh mảnh phong cách Thụy Sĩ */}
          <div className="mt-12 grid grid-cols-3 border-t border-ink/10 pt-6">
            {t.stats.slice(0, 3).map((st, idx) => (
              <div key={st.label} className={idx > 0 ? "border-l border-ink/10 pl-4" : "pr-3"}>
                <div className="text-2xl font-extrabold tabular-nums tracking-tight text-ink sm:text-3xl">
                  {st.value}
                </div>
                <div className="mt-1 text-[11px] font-semibold leading-snug text-slate-500">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cột phải (7/12): Tường 3 cột ảnh HD chạy dọc ngược chiều tự động */}
        <div className="v3-col-mask relative h-[440px] bg-[#faf9f6] px-4 sm:h-[540px] sm:px-6 lg:col-span-7 lg:h-[calc(100svh-64px)] lg:max-h-[760px] lg:min-h-[600px]">
          <div className="grid h-full grid-cols-2 gap-3.5 sm:grid-cols-3">
            {renderColumn(col1, "v3-col-up 34s linear infinite")}
            {renderColumn(col2, "v3-col-down 38s linear infinite")}
            {renderColumn(col3, "v3-col-up 30s linear infinite", true)}
          </div>
        </div>
      </div>
    </section>
  );
}
