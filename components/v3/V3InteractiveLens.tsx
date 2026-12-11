"use client";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/dict";

type Pair = {
  leftSrc: string;
  rightSrc: string;
  leftLabel: string;
  rightLabel: string;
};

/**
 * Màn so sánh thực tế có thanh kéo tương tác (Interactive Split-Compare Lens):
 * - Tự động lướt nhẹ khi chưa chạm để khách nhận ra ngay có thể kéo qua lại
 * - Kéo chuột / vuốt tay để mở trọn vẹn ảnh trái hoặc ảnh phải ở độ phân giải HD 1600px
 */
export default function V3InteractiveLens({
  t,
  onOpenPhoto,
}: {
  t: Dict;
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const pairs: Pair[] = [
    {
      leftSrc: "/images/linh-vuc/san-bay-long-thanh.jpg",
      rightSrc: "/images/linh-vuc/xe-ben-cong-truong.jpg",
      leftLabel: t.v3.lensPairs[0].left,
      rightLabel: t.v3.lensPairs[0].right,
    },
    {
      leftSrc: "/images/linh-vuc/bai-vat-lieu.jpg",
      rightSrc: "/images/linh-vuc/cao-toc.jpg",
      leftLabel: t.v3.lensPairs[1].left,
      rightLabel: t.v3.lensPairs[1].right,
    },
    {
      leftSrc: "/images/linh-vuc/cang-boc-xep.jpg",
      rightSrc: "/images/linh-vuc/thep-cuon.jpg",
      leftLabel: t.v3.lensPairs[2].left,
      rightLabel: t.v3.lensPairs[2].right,
    },
  ];

  const [pairIdx, setPairIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const [interacted, setInteracted] = useState(false);
  const dragging = useRef(false);
  const frameRef = useRef<HTMLDivElement>(null);

  // Tự lướt nhịp nhàng qua lại khi người dùng chưa kéo
  useEffect(() => {
    if (interacted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const s = (now - start) / 1000;
      setPos(50 + Math.sin(s * 0.9) * 20);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [interacted, pairIdx]);

  const updateFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
    setPos(pct);
  };

  const cur = pairs[pairIdx];

  return (
    <section id="so-sanh-v3" className="scroll-mt-16 border-b border-ink/10 bg-[#f5f4f0] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#e5232a]">
              <span className="h-[2px] w-6 bg-[#e5232a]" />
              {t.v3.lensEyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              {t.v3.lensTitle}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {pairs.map((p, idx) => (
              <button
                key={p.leftSrc}
                type="button"
                onClick={() => {
                  setPairIdx(idx);
                  setInteracted(false);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  idx === pairIdx
                    ? "bg-ink text-white shadow-sm"
                    : "border border-ink/10 bg-white text-slate-600 hover:border-ink hover:text-ink"
                }`}
              >
                0{idx + 1} · {p.leftLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Khung kéo so sánh HD tỉ lệ rộng */}
        <div className="mt-8 overflow-hidden rounded-[26px] border border-ink/12 bg-white p-2 shadow-[0_24px_60px_rgba(11,37,69,.10)]">
          <div
            ref={frameRef}
            onPointerDown={(e) => {
              dragging.current = true;
              setInteracted(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!dragging.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              dragging.current = false;
            }}
            onPointerCancel={() => {
              dragging.current = false;
            }}
            className="relative h-[300px] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-[20px] bg-navy-950 sm:h-[460px] lg:h-[580px]"
          >
            {/* Ảnh nền bên phải */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cur.rightSrc}
              alt={cur.rightLabel}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Ảnh phủ bên trái cắt theo vị trí thanh kéo */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${(100 - pos).toFixed(2)}% 0 0)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cur.leftSrc}
                alt={cur.leftLabel}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Đường ranh giới + tay nắm kéo */}
            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-white shadow-[0_0_20px_rgba(0,0,0,.5)]"
              style={{ left: `${pos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-ink text-xs font-extrabold text-white shadow-[0_12px_30px_rgba(0,0,0,.35)]">
                ↔
              </div>
            </div>

            {/* Nhãn góc trái & góc phải (bấm để xem ảnh lớn) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPhoto(cur.leftSrc, frameRef.current?.getBoundingClientRect() ?? null);
              }}
              className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2 rounded-full bg-white/92 px-4 py-2 text-xs font-bold text-ink shadow-md backdrop-blur transition hover:bg-amber-brand"
            >
              <span className="h-2 w-2 rounded-full bg-[#1a75bc]" />
              <span>{cur.leftLabel}</span>
              <span aria-hidden>↗</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPhoto(cur.rightSrc, frameRef.current?.getBoundingClientRect() ?? null);
              }}
              className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full bg-white/92 px-4 py-2 text-xs font-bold text-ink shadow-md backdrop-blur transition hover:bg-amber-brand"
            >
              <span className="h-2 w-2 rounded-full bg-[#e5232a]" />
              <span>{cur.rightLabel}</span>
              <span aria-hidden>↗</span>
            </button>

            <div className="pointer-events-none absolute left-1/2 top-4 z-10 hidden -translate-x-1/2 rounded-full bg-ink/75 px-3.5 py-1 text-[11px] font-semibold text-white backdrop-blur sm:block">
              {t.v3.lensHint}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
