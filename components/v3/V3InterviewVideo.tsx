"use client";
import { useState } from "react";
import VideoModal from "@/components/VideoModal";
import { site } from "@/lib/site";
import type { Dict } from "@/lib/dict";

const VIDEO_POSTER = "/images/linh-vuc/xe-ben-cong-truong.jpg";

/**
 * Khối Video Phỏng Vấn ưu tiên ngay dưới Hero ở phiên bản V3 (Biên tập Thụy Sĩ nền sáng):
 * - Cột trái (5/12): Thông tin phóng sự & diễn giả kẻ vạch đỏ thương hiệu
 * - Cột phải (7/12): Khung video 16:9 sắc nét đặt trong viền kiến trúc mảnh
 */
export default function V3InterviewVideo({ t }: { t: Dict }) {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="phong-van-v3"
      className="scroll-mt-16 border-b border-ink/10 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Cột trái (5/12): Thông điệp & diễn giả phong cách tạp chí */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#e5232a]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e5232a] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e5232a]" />
            </span>
            {t.video.badge}
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl">
            {t.about.title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-[15px]">
            {t.about.body[0]}
          </p>

          {/* Khối thông tin diễn giả kẻ vạch đứng đỏ */}
          <div className="mt-6 border-l-2 border-[#e5232a] pl-4">
            <div className="text-sm font-extrabold text-ink">{t.about.videoTitle}</div>
            <div className="mt-0.5 text-xs font-medium text-slate-500">{t.about.videoCaption}</div>
          </div>
        </div>

        {/* Cột phải (7/12): Khung màn ảnh phỏng vấn 16:9 */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[26px] border border-ink/12 bg-[#f5f4f0] p-2.5 shadow-[0_24px_60px_rgba(11,37,69,.10)]">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.video.watch}
              className="group relative block aspect-video w-full overflow-hidden rounded-[18px] bg-navy-950 text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={VIDEO_POSTER}
                alt={t.about.videoTitle}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />

              <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wider text-ink backdrop-blur">
                16:9 HD
              </span>

              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-white/95 text-ink shadow-[0_20px_50px_rgba(0,0,0,.35)] transition duration-300 group-hover:scale-110 group-hover:bg-[#e5232a] group-hover:text-white">
                  <svg className="ml-1" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5 text-white">
                <span className="truncate text-sm font-bold sm:text-base">{t.about.videoTitle}</span>
                <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur transition group-hover:bg-white group-hover:text-ink">
                  {t.video.watch}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <VideoModal
          url={site.interviewVideoUrl}
          poster={VIDEO_POSTER}
          title={t.about.videoTitle}
          caption={t.about.videoCaption}
          closeLabel={t.sphere.close}
          comingSoon={t.video.comingSoon}
          onClose={() => setOpen(false)}
        />
      )}
    </section>
  );
}
