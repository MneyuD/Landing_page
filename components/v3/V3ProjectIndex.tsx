"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/dict";

export type V3ProjectRow = {
  src: string;
  name: string;
  tag: string;
  desc: string;
};

const AUTO_MS = 3000;

/**
 * Hồ sơ công trình tiêu biểu V3 — Sân khấu ảnh 3D Coverflow tự xoay (3D Perspective Stage):
 * - Ảnh trung tâm hiển thị lớn, thẳng góc và sắc nét; các dự án hai bên nghiêng 3D xoay theo vòng cung
 * - Tự động lướt mượt qua từng công trình (tạm dừng khi rê chuột), hỗ trợ bấm thẻ bên cạnh hoặc vuốt ngang
 * - Bấm vào ảnh trung tâm để mở Lightbox độ phân giải cao
 */
export default function V3ProjectIndex({
  t,
  projects,
  onOpenPhoto,
}: {
  t: Dict;
  projects: V3ProjectRow[];
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragX = useRef<number | null>(null);
  const n = projects.length;

  const go = useCallback((next: number) => {
    if (!n) return;
    setActive(((next % n) + n) % n);
  }, [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    const id = window.setTimeout(() => go(active + 1), AUTO_MS);
    return () => clearTimeout(id);
  }, [active, paused, n, go]);

  // Tính độ lệch ngắn nhất theo vòng tròn (-2, -1, 0, +1, +2, +3)
  const relOffset = (idx: number) => {
    let d = idx - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const current = projects[active] ?? projects[0];

  return (
    <section
      id="du-an-v3"
      className="scroll-mt-16 overflow-hidden border-b border-ink/10 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#1a75bc]">
              <span className="h-[2px] w-6 bg-[#1a75bc]" />
              {t.v3.indexEyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              {t.projects.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-xs font-bold tabular-nums text-slate-400">
              {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label={t.sphere.prev}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/12 bg-white text-lg font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? t.sphere.play : t.sphere.pause}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/12 bg-white text-ink transition hover:border-ink hover:bg-ink hover:text-white"
            >
              {paused ? (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z" /></svg>
              )}
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label={t.sphere.next}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/12 bg-white text-lg font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
            >
              ›
            </button>
          </div>
        </div>

        {/* Sân khấu 3D Coverflow — các tấm ảnh xếp cánh vòng cung trong không gian 3D */}
        <div
          onPointerDown={(e) => {
            dragX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragX.current === null) return;
            const dx = e.clientX - dragX.current;
            dragX.current = null;
            if (Math.abs(dx) > 45) go(dx < 0 ? active + 1 : active - 1);
          }}
          className="relative mt-10 h-[320px] touch-pan-y select-none sm:h-[430px] lg:h-[510px]"
          style={{ perspective: "1500px" }}
        >
          {projects.map((proj, idx) => {
            const d = relOffset(idx);
            const abs = Math.abs(d);
            const isCenter = d === 0;
            const visible = abs <= 2;

            // Tính vị trí & góc nghiêng 3D theo độ lệch khỏi tâm
            const tx = d === 0 ? 0 : d * (abs === 1 ? 54 : 88);
            const tz = abs === 0 ? 0 : abs === 1 ? -150 : -300;
            const ry = d === 0 ? 0 : d > 0 ? (abs === 1 ? -24 : -38) : abs === 1 ? 24 : 38;
            const sc = abs === 0 ? 1 : abs === 1 ? 0.85 : 0.7;
            const op = !visible ? 0 : abs === 0 ? 1 : abs === 1 ? 0.82 : 0.42;

            return (
              <div
                key={proj.name}
                onClick={(e) => {
                  if (isCenter) {
                    onOpenPhoto(proj.src, e.currentTarget.getBoundingClientRect());
                  } else {
                    go(idx);
                  }
                }}
                role="button"
                tabIndex={visible ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    go(idx);
                  }
                }}
                aria-label={proj.name}
                className={`group absolute left-1/2 top-1/2 h-[280px] w-[86vw] max-w-[780px] overflow-hidden rounded-[26px] border-2 bg-navy-950 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:h-[390px] sm:w-[74vw] lg:h-[470px] lg:w-[62%] ${
                  isCenter
                    ? "z-30 cursor-zoom-in border-white shadow-[0_32px_80px_rgba(11,37,69,.26)]"
                    : abs === 1
                      ? "z-20 cursor-pointer border-white/80 shadow-[0_20px_50px_rgba(11,37,69,.16)]"
                      : "z-10 cursor-pointer border-white/50 shadow-lg"
                }`}
                style={{
                  opacity: op,
                  pointerEvents: visible ? "auto" : "none",
                  transform: `translate(-50%, -50%) translate3d(${tx}%, 0, ${tz}px) rotateY(${ry}deg) scale(${sc})`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={proj.src}
                  alt={proj.name}
                  draggable={false}
                  loading="lazy"
                  className={`h-full w-full object-cover transition duration-700 ${
                    isCenter ? "scale-100 brightness-100 group-hover:scale-105" : "scale-105 brightness-75 saturate-75"
                  }`}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />

                <div
                  className={`absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 text-white transition-opacity duration-500 sm:p-7 ${
                    isCenter ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div>
                    <span className="inline-block rounded-full bg-amber-brand px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                      {proj.tag}
                    </span>
                    <h3 className="mt-2.5 text-xl font-extrabold leading-tight sm:text-2xl lg:text-3xl">
                      {proj.name}
                    </h3>
                    <p className="mt-1 text-xs text-white/80 sm:text-sm">{proj.desc}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur transition group-hover:bg-amber-brand group-hover:text-navy-950">
                    {t.v2.openPhoto} ↗
                  </span>
                </div>

                {/* Thanh tiến trình tự động chuyển sau mỗi 3 giây */}
                {isCenter && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3.5px] bg-white/25">
                    <div
                      key={`cf-bar-${active}-${paused}`}
                      className="v3-motion h-full origin-left bg-amber-brand"
                      style={{
                        animation: `showcase-bar ${AUTO_MS}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Thanh chọn nhanh từng công trình phía dưới */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {projects.map((proj, idx) => {
            const isAct = idx === active;
            return (
              <button
                key={proj.name}
                type="button"
                onClick={() => go(idx)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  isAct
                    ? "bg-ink text-white shadow-sm"
                    : "bg-[#f4f3ef] text-slate-600 hover:bg-ink/10 hover:text-ink"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isAct ? "bg-amber-brand" : "bg-slate-400"}`} />
                <span className="max-w-[180px] truncate">{proj.name}</span>
              </button>
            );
          })}
        </div>
        <span className="sr-only">{current?.name}</span>
      </div>
    </section>
  );
}
