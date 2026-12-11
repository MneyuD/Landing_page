"use client";
import { useState } from "react";
import VideoModal from "@/components/VideoModal";
import { site } from "@/lib/site";
import type { Dict } from "@/lib/dict";

const VIDEO_POSTER = "/images/linh-vuc/xe-ben-cong-truong.jpg";

/**
 * Khối Video Phỏng Vấn ưu tiên ngay dưới Hero ở phiên bản V2 (nền tối điện ảnh đồng bộ):
 * - Cột trái (7/12): Khung màn ảnh 16:9 lớn, huy hiệu phát sóng DNTV, nút Play nổi bật
 * - Cột phải (5/12): Thông điệp năng lực & nút phát phóng sự trực tiếp
 */
export default function V2InterviewVideo({ t }: { t: Dict }) {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="phong-van-v2"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/10 bg-[#060d18] py-16 text-white lg:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-amber-brand/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-12">
        {/* Cột trái (7/12): Khung video phỏng vấn 16:9 nổi bật */}
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.video.watch}
            className="group relative block aspect-video w-full overflow-hidden rounded-[26px] border border-white/15 bg-navy-950 text-left shadow-[0_28px_80px_rgba(0,0,0,.55)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={VIDEO_POSTER}
              alt={t.about.videoTitle}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060d18]/90 via-[#060d18]/25 to-[#060d18]/35 transition group-hover:via-[#060d18]/15" />

            {/* Huy hiệu phát sóng truyền hình góc trên trái */}
            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060d18]/75 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-amber-brand backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e5232a] opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e5232a]" />
              </span>
              {t.video.badge}
            </span>

            {/* Nút Play trung tâm */}
            <span className="absolute inset-0 grid place-items-center">
              <span className="relative grid h-20 w-20 place-items-center rounded-full bg-amber-brand text-navy-950 shadow-[0_18px_46px_rgba(242,165,22,.45)] transition duration-300 group-hover:scale-110 group-hover:bg-white">
                <span className="absolute inset-0 animate-ping rounded-full bg-amber-brand/35" />
                <svg className="relative ml-1" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>

            {/* Thanh tên phóng sự & diễn giả ở mép dưới */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <div className="text-base font-extrabold text-white sm:text-lg">
                {t.about.videoTitle}
              </div>
              <div className="mt-0.5 text-xs font-medium text-white/75 sm:text-sm">
                {t.about.videoCaption}
              </div>
            </div>
          </button>
        </div>

        {/* Cột phải (5/12): Bối cảnh & giá trị doanh nghiệp */}
        <div className="lg:col-span-5">
          <span className="eyebrow !text-amber-brand">{t.about.eyebrow}</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white md:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-[15px]">
            {t.about.body[0]}
          </p>

          <ul className="mt-6 space-y-2.5">
            {t.about.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-sm font-semibold text-white/90">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-brand/20 text-xs text-amber-brand">
                  ✓
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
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
