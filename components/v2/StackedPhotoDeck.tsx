"use client";
import { useEffect, useRef } from "react";
import type { Dict } from "@/lib/dict";

export type DeckCard = {
  src: string;
  title: string;
  desc: string;
};

/**
 * Thẻ ảnh xếp chồng 3D lật theo cuộn (Sticky Pinned Photo Deck):
 * Mỗi dịch vụ hiển thị thành 1 tấm ảnh lớn sắc nét; khi cuộn xuống, tấm mới trượt đè lên
 * trong khi tấm cũ tự thu nhỏ nhẹ và lùi sâu xuống nền tạo hiệu ứng album 3D trực quan.
 */
export default function StackedPhotoDeck({
  t,
  cards,
  onOpenPhoto,
}: {
  t: Dict;
  cards: DeckCard[];
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      for (let i = 0; i < cards.length; i++) {
        const inner = innerRefs.current[i];
        const nextWrap = itemRefs.current[i + 1];
        if (!inner) continue;
        if (!nextWrap) {
          inner.style.transform = "scale(1) translate3d(0, 0, 0)";
          inner.style.filter = "brightness(1)";
          continue;
        }
        const nextTop = nextWrap.getBoundingClientRect().top;
        // Khi thẻ kế tiếp tiến từ đáy màn hình lên vị trí đè thẻ hiện tại
        const progress = Math.max(0, Math.min(1, (vh - nextTop) / (vh * 0.72)));
        const scale = 1 - progress * 0.085;
        const y = -progress * 18;
        const bright = 1 - progress * 0.35;
        inner.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${y.toFixed(1)}px, 0)`;
        inner.style.filter = `brightness(${bright.toFixed(3)})`;
      }
      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [cards.length]);

  return (
    <section id="nang-luc-v2" className="relative scroll-mt-16 bg-[#060d18] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span className="eyebrow !text-amber-brand">{t.v2.deckEyebrow}</span>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white md:text-5xl">
            {t.v2.deckTitle}
          </h2>
        </div>

        <div className="mt-14 space-y-8 lg:space-y-12">
          {cards.map((card, i) => (
            <div
              key={card.src}
              ref={(n) => { itemRefs.current[i] = n; }}
              className="sticky"
              style={{ top: `${88 + i * 16}px` }}
            >
              <div
                ref={(n) => { innerRefs.current[i] = n; }}
                className="overflow-hidden rounded-[30px] border border-white/12 bg-[#0c1c33] shadow-[0_30px_90px_rgba(0,0,0,.55)] will-change-transform"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Khung ảnh lớn chiếm 8/12 bề ngang */}
                  <div
                    onClick={(e) => onOpenPhoto(card.src, e.currentTarget.getBoundingClientRect())}
                    className="group relative aspect-[16/10] cursor-zoom-in overflow-hidden lg:col-span-8 lg:aspect-auto lg:min-h-[460px]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.src}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#060d18]/45 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-[#060d18]/75 px-3.5 py-1.5 text-xs font-extrabold tabular-nums text-amber-brand ring-1 ring-white/15 backdrop-blur">
                      {String(i + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Cột thông tin súc tích 4/12 */}
                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-4 lg:p-10">
                    <div>
                      <div className="text-5xl font-extrabold tabular-nums text-white/10 lg:text-6xl">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <h3 className="mt-4 text-2xl font-extrabold leading-snug text-white lg:text-3xl">
                        {card.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-[15px]">
                        {card.desc}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={(e) => onOpenPhoto(card.src, e.currentTarget.getBoundingClientRect())}
                        className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-amber-brand hover:text-navy-950"
                      >
                        {t.v2.openPhoto} ↗
                      </button>
                      <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#f28a2e] to-[#1a75bc]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
