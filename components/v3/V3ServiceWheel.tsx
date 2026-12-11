"use client";
import { useCallback, useEffect, useState } from "react";
import type { Dict } from "@/lib/dict";

const SERVICE_DURATION_MS = 3800;

// Ghép ảnh chuẩn HD 1600px tương ứng từng nhóm dịch vụ để khung lớn luôn sắc nét
const hdServiceImages = [
  "/images/linh-vuc/tau-container.jpg",
  "/images/linh-vuc/kho-hoa-chat.jpg",
  "/images/linh-vuc/xe-ben-cong-truong.jpg",
  "/images/linh-vuc/thep-cuon.jpg",
  "/images/linh-vuc/bai-vat-lieu.jpg",
  "/images/linh-vuc/boc-xep-xi-mang.jpg",
  "/images/linh-vuc/cao-toc.jpg",
  "/images/linh-vuc/cang-boc-xep.jpg",
];

/**
 * Khối Dịch vụ V3 — Hiệu ứng mở khẩu độ tròn (Circular Iris Bloom) tự động chuyển:
 * - Cột trái: 8 dịch vụ dạng danh sách mảnh có thanh tiến trình chạy dọc ở mục đang hiển thị
 * - Cột phải: Khung ảnh lớn chuẩn HD mở bung ra từ tâm theo hình tròn mỗi khi đổi dịch vụ
 */
export default function V3ServiceWheel({
  t,
  onOpenPhoto,
}: {
  t: Dict;
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const services = t.services.items;
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  const select = useCallback((idx: number) => {
    setActive((cur) => {
      if (cur !== idx) setPrev(cur);
      return idx;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => {
      select((active + 1) % services.length);
    }, SERVICE_DURATION_MS);
    return () => clearTimeout(id);
  }, [active, paused, services.length, select]);

  const curItem = services[active];
  const curSrc = hdServiceImages[active] ?? hdServiceImages[0];
  const prevSrc = prev !== null ? hdServiceImages[prev] : null;

  return (
    <section
      id="dich-vu-v3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="scroll-mt-16 border-b border-ink/10 bg-[#f5f4f0] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-amber-dark">
            <span className="h-[2px] w-6 bg-amber-brand" />
            {t.v3.wheelEyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {t.v3.wheelTitle}
          </h2>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Trái (5/12): Danh sách 8 dịch vụ tương tác tự chạy */}
          <div className="flex flex-col divide-y divide-ink/10 overflow-hidden rounded-[24px] border border-ink/10 bg-white lg:col-span-5">
            {services.map((sv, idx) => {
              const isAct = idx === active;
              return (
                <button
                  key={sv.title}
                  type="button"
                  onMouseEnter={() => select(idx)}
                  onClick={() => select(idx)}
                  className={`relative flex flex-1 flex-col justify-center px-5 py-3.5 text-left transition-colors ${
                    isAct ? "bg-ink text-white" : "bg-white text-ink hover:bg-[#f6f5f2]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isAct ? "text-amber-brand" : "text-slate-400"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-bold sm:text-[15px]">{sv.title}</span>
                    </span>
                    <span className={`text-xs ${isAct ? "text-amber-brand" : "text-slate-300"}`}>→</span>
                  </div>

                  {isAct && (
                    <p className="mt-1.5 pl-7 text-xs leading-relaxed text-white/75 animate-[lb-fade_.3s_ease]">
                      {sv.desc}
                    </p>
                  )}

                  {isAct && (
                    <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-white/15">
                      <div
                        key={`sv-bar-${active}-${paused}`}
                        className="v3-motion h-full origin-left bg-amber-brand"
                        style={{
                          animation: `showcase-bar ${SERVICE_DURATION_MS}ms linear forwards`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Phải (7/12): Khung ảnh lớn nở khẩu độ tròn (Iris Bloom) */}
          <div className="overflow-hidden rounded-[26px] border border-ink/10 bg-white p-2.5 shadow-[0_24px_60px_rgba(11,37,69,.10)] lg:col-span-7">
            <div
              onClick={(e) => onOpenPhoto(curSrc, e.currentTarget.getBoundingClientRect())}
              className="group relative h-[320px] w-full cursor-zoom-in overflow-hidden rounded-[18px] bg-navy-950 sm:h-[460px] lg:h-full lg:min-h-[540px]"
            >
              {prevSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={prevSrc}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}

              <div
                key={`iris-${active}`}
                className="v3-motion absolute inset-0"
                style={{ animation: "v3-iris 720ms cubic-bezier(.22,1,.36,1) both" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={curSrc}
                  alt={curItem.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-white sm:p-7">
                <div key={active} className="max-w-md animate-[lb-fade_.35s_ease]">
                  <span className="text-xs font-bold tabular-nums uppercase tracking-[.18em] text-amber-brand">
                    {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-extrabold leading-tight sm:text-3xl">
                    {curItem.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/80">{curItem.desc}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur transition group-hover:bg-amber-brand group-hover:text-navy-950">
                  {t.v2.openPhoto} ↗
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
