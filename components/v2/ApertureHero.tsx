"use client";
import { useCallback, useEffect, useState } from "react";
import type { Dict } from "@/lib/dict";

export type V2Photo = { src: string; caption: string; tag?: string };

const HERO_DURATION_MS = 4600;

/**
 * Màn mở đầu V2 — Sân khấu ảnh toàn màn hình tối giản, tự động chuyển động:
 * - Hiển thị trọn vẹn 100vw × 100svh khung ảnh thực tế, không che khuất bởi dải ảnh nhỏ hay bộ đếm
 * - Tự động lia/thu phóng nhẹ kiểu Ken Burns + hiệu ứng màn trập quét ngang mượt mà qua từng ảnh
 * - Khối tiêu đề thương hiệu nổi bật đặt gọn giữa bên trái
 */
export default function ApertureHero({
  t,
  featured,
  onOpenPhoto,
}: {
  t: Dict;
  featured: V2Photo[];
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  const go = useCallback(
    (next: number) => {
      const total = featured.length;
      if (!total) return;
      const idx = ((next % total) + total) % total;
      setActive((cur) => {
        if (cur !== idx) setPrev(cur);
        return idx;
      });
    },
    [featured.length],
  );

  // Tự động chạy lần lượt qua toàn bộ ảnh nổi bật
  useEffect(() => {
    if (featured.length < 2) return;
    const id = window.setTimeout(() => go(active + 1), HERO_DURATION_MS);
    return () => clearTimeout(id);
  }, [active, featured.length, go]);

  const current = featured[active] ?? featured[0];
  const prevPhoto = prev !== null ? featured[prev] : null;

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#060d18] text-white"
    >
      {/* Sân khấu ảnh toàn màn hình 100% — tự động chuyển động Ken Burns + màn trập quét ngang */}
      <div
        onClick={(e) => onOpenPhoto(current.src, e.currentTarget.getBoundingClientRect())}
        className="absolute inset-0 cursor-zoom-in overflow-hidden"
      >
        {prevPhoto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={prevPhoto.src}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div
          key={`wipe-${active}`}
          className="v2-motion absolute inset-0 overflow-hidden"
          style={{ animation: "v2-wipe 850ms cubic-bezier(.72,0,.22,1) both" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.caption}
            className="v2-motion h-full w-full object-cover will-change-transform"
            style={{ animation: `v2-kenburns ${HERO_DURATION_MS + 900}ms ease-out forwards` }}
          />
        </div>

        {/* Lớp phủ dịu mép trên và mép trái đỡ khối chữ nổi bật */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060d18]/65 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full max-w-2xl bg-gradient-to-r from-[#060d18]/78 via-[#060d18]/36 to-transparent" />
      </div>

      {/* Khối thông điệp chính đặt căn giữa theo chiều dọc ở bên trái */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 mx-auto max-w-7xl -translate-y-1/2 px-5 sm:px-6">
        <div className="pointer-events-auto max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-brand/40 bg-[#060d18]/65 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[.18em] text-amber-brand backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-brand" />
            {t.hero.eyebrow}
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.24] tracking-tight text-white drop-shadow-[0_6px_26px_rgba(0,0,0,.48)] sm:text-5xl lg:text-[56px]">
            {t.v2.heroTitle[0]}
            <br />
            <span className="text-amber-brand">{t.v2.heroTitle[1]}</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 drop-shadow sm:text-base">
            {t.v2.heroSub}
          </p>
        </div>
      </div>
    </section>
  );
}
