"use client";
import { useEffect, useRef } from "react";
import type { Dict } from "@/lib/dict";
import type { V2Photo } from "./ApertureHero";

/**
 * Băng chuyền ảnh 2 hàng chạy ngược chiều theo cuộn + nghiêng theo gia tốc cuộn (Velocity Skew):
 * - Hàng 1 trượt sang trái, Hàng 2 trượt sang phải mượt mà khi người dùng cuộn trang
 * - Khi cuộn nhanh, các khung ảnh nghiêng nhẹ theo quán tính rồi đàn hồi thẳng lại khi dừng
 * - Bấm bất kỳ ảnh nào để phóng to xem chi tiết
 */
export default function KineticFilmstrip({
  t,
  rowA,
  rowB,
  onOpenPhoto,
}: {
  t: Dict;
  rowA: V2Photo[];
  rowB: V2Photo[];
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const wrapRef = useRef<HTMLElement>(null);
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const a = trackARef.current;
    const b = trackBRef.current;
    if (!wrap || !a || !b) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let curP = 0.5;
    let lastScroll = window.scrollY;
    let skew = 0;

    const tick = () => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = Math.max(1, rect.height + vh);
      const targetP = Math.max(0, Math.min(1, (vh - rect.top) / total));

      curP += (targetP - curP) * 0.1;

      const sy = window.scrollY;
      const vel = Math.max(-45, Math.min(45, sy - lastScroll));
      lastScroll = sy;
      const targetSkew = vel * 0.14;
      skew += (targetSkew - skew) * 0.12;

      const travelA = -curP * 420;
      const travelB = -380 + curP * 420;

      a.style.transform = `translate3d(${travelA.toFixed(1)}px, 0, 0) skewX(${(-skew).toFixed(2)}deg)`;
      b.style.transform = `translate3d(${travelB.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const renderCard = (photo: V2Photo, i: number) => (
    <button
      key={`${photo.src}-${i}`}
      type="button"
      onClick={(e) => onOpenPhoto(photo.src, e.currentTarget.getBoundingClientRect())}
      className="group relative w-[300px] shrink-0 overflow-hidden rounded-[22px] bg-white p-2 text-left shadow-[0_16px_44px_rgba(11,37,69,.10)] ring-1 ring-navy-900/8 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(11,37,69,.18)] sm:w-[400px] lg:w-[460px]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-sand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          alt={photo.caption}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 text-white">
          <span className="truncate text-sm font-bold">{photo.caption}</span>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 text-xs font-bold backdrop-blur transition group-hover:bg-amber-brand group-hover:text-navy-950">
            ↗
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <section ref={wrapRef} className="overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">{t.v2.stripEyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 md:text-4xl">
              {t.v2.stripTitle}
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-xs font-bold text-navy-900">
            <span className="h-2 w-2 rounded-full bg-amber-brand" />
            {t.v2.stripHint}
          </span>
        </div>
      </div>

      <div className="mt-12 space-y-5">
        <div ref={trackARef} className="flex gap-5 px-6 will-change-transform">
          {[...rowA, ...rowA].map((p, i) => renderCard(p, i))}
        </div>
        <div ref={trackBRef} className="flex gap-5 px-6 will-change-transform">
          {[...rowB, ...rowB].map((p, i) => renderCard(p, i))}
        </div>
      </div>
    </section>
  );
}
