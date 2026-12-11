"use client";
import { useCallback, useEffect, useState } from "react";
import type { Dict } from "@/lib/dict";

export type CurtainProject = {
  src: string;
  name: string;
  tag: string;
  desc: string;
};

const PROJECT_DURATION_MS = 4200;

/**
 * Trình chiếu dự án toàn cảnh tự động chạy (Auto-Gliding Panoramic Showcase):
 * - Khung ảnh ngang cỡ lớn (full tỉ lệ 16:9 / 16:10) hiển thị trọn vẹn từng công trình không bị cắt hẹp
 * - Tự động chuyển mượt qua lần lượt cả 6 dự án với hiệu ứng màn trập + lia ảnh Ken Burns dịu nhẹ
 * - Dải 6 thẻ ảnh sáng rõ phía dưới đồng bộ thanh tiến trình để khách nhìn thấy mọi dự án cùng lúc
 */
export default function ProjectCurtain({
  t,
  projects,
  onOpenPhoto,
}: {
  t: Dict;
  projects: CurtainProject[];
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (next: number) => {
      const total = projects.length;
      if (!total) return;
      const idx = ((next % total) + total) % total;
      setActive((cur) => {
        if (cur !== idx) setPrev(cur);
        return idx;
      });
    },
    [projects.length],
  );

  useEffect(() => {
    if (paused || projects.length < 2) return;
    const id = window.setTimeout(() => go(active + 1), PROJECT_DURATION_MS);
    return () => clearTimeout(id);
  }, [active, paused, projects.length, go]);

  const current = projects[active] ?? projects[0];
  const prevProj = prev !== null ? projects[prev] : null;

  return (
    <section
      id="du-an-v2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="scroll-mt-16 bg-[#f6f4ef] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Thanh tiêu đề gọn + nút chuyển / tạm dừng */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">{t.v2.curtainEyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 md:text-4xl">
              {t.projects.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-xs font-extrabold tabular-nums text-navy-900/60">
              {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label={t.sphere.prev}
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-lg font-bold text-navy-900 shadow-sm ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? t.sphere.play : t.sphere.pause}
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-navy-900 shadow-sm ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950"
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
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-lg font-bold text-navy-900 shadow-sm ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950"
            >
              ›
            </button>
          </div>
        </div>

        {/* Khung ảnh toàn cảnh cỡ lớn: hiển thị trọn vẹn ảnh ngang của dự án */}
        <div className="mt-8 overflow-hidden rounded-[28px] bg-white p-2.5 shadow-[0_24px_70px_rgba(11,37,69,.14)] ring-1 ring-navy-900/8">
          <div
            onClick={(e) => onOpenPhoto(current.src, e.currentTarget.getBoundingClientRect())}
            className="group relative h-[300px] w-full cursor-zoom-in overflow-hidden rounded-[20px] bg-navy-950 sm:h-[460px] lg:h-[600px]"
          >
            {prevProj && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={prevProj.src}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

            <div
              key={`proj-wipe-${active}`}
              className="v2-motion absolute inset-0 overflow-hidden"
              style={{ animation: "v2-wipe 780ms cubic-bezier(.72,0,.22,1) both" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.name}
                className="v2-motion h-full w-full object-cover will-change-transform"
                style={{
                  animation: `v2-kenburns ${PROJECT_DURATION_MS + 900}ms ease-out forwards`,
                  animationPlayState: paused ? "paused" : "running",
                }}
              />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />

            {/* Thông tin dự án gọn gàng ở sát đáy khung ảnh */}
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-white sm:p-8">
              <div key={active} className="animate-[lb-fade_.4s_ease]">
                <span className="inline-block rounded-full bg-amber-brand px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-navy-950">
                  {current.tag}
                </span>
                <h3 className="mt-2.5 text-2xl font-extrabold leading-tight sm:text-3xl">
                  {current.name}
                </h3>
                <p className="mt-1 text-sm text-white/80">{current.desc}</p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur-md transition group-hover:bg-amber-brand group-hover:text-navy-950">
                {t.v2.openPhoto} ↗
              </span>
            </div>
          </div>
        </div>

        {/* Dải 6 thẻ ảnh dự án rõ nét bên dưới — tự chạy đồng bộ thanh tiến trình */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {projects.map((proj, idx) => {
            const isCur = idx === active;
            return (
              <button
                key={proj.src}
                type="button"
                onClick={() => go(idx)}
                className={`group relative overflow-hidden rounded-2xl bg-white p-1.5 text-left transition duration-300 ${
                  isCur
                    ? "-translate-y-1 shadow-[0_14px_32px_rgba(11,37,69,.16)] ring-2 ring-amber-brand"
                    : "opacity-75 shadow-sm ring-1 ring-navy-900/8 hover:-translate-y-0.5 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-sand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proj.src}
                    alt={proj.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {isCur && (
                    <div className="absolute inset-x-0 top-0 h-[3px] bg-black/25">
                      <div
                        key={`pbar-${active}-${paused}`}
                        className="v2-motion h-full origin-left bg-amber-brand"
                        style={{
                          animation: `showcase-bar ${PROJECT_DURATION_MS}ms linear forwards`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="mt-2 px-1 pb-0.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-dark">
                    <span className="tabular-nums">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="truncate text-slate-400">{proj.tag}</span>
                  </div>
                  <div className="mt-0.5 truncate text-xs font-extrabold text-navy-900">
                    {proj.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
