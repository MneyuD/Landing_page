"use client";
import { useEffect } from "react";
import { createPortal } from "react-dom";

function toEmbedUrl(raw: string): { kind: "file" | "iframe"; src: string } | null {
  const url = raw.trim();
  if (!url) return null;
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url)) {
    return { kind: "file", src: url };
  }
  const ytWatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
  if (ytWatch) {
    return { kind: "iframe", src: `https://www.youtube.com/embed/${ytWatch[1]}?autoplay=1&rel=0` };
  }
  return { kind: "iframe", src: url };
}

/** Cửa sổ phát video phỏng vấn dùng chung (hỗ trợ cả link YouTube lẫn file .mp4 nội bộ) */
export default function VideoModal({
  url,
  poster,
  title,
  caption,
  closeLabel,
  comingSoon,
  onClose,
}: {
  url: string;
  poster: string;
  title: string;
  caption: string;
  closeLabel: string;
  comingSoon: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;
  const media = toEmbedUrl(url);

  return createPortal(
    <div
      className="fixed inset-0 z-[210] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-[#05101f]/75 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl bg-[#071426] text-white shadow-[0_32px_90px_rgba(0,0,0,.55)] ring-1 ring-white/15 animate-[lb-fade_.22s_ease]">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-white sm:text-base">{title}</div>
            <div className="truncate text-xs text-white/60">{caption}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-xl leading-none text-white transition hover:bg-amber-brand hover:text-navy-950"
          >
            ×
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          {media?.kind === "file" ? (
            <video
              src={media.src}
              poster={poster}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          ) : media?.kind === "iframe" ? (
            <iframe
              src={media.src}
              title={title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={poster} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-35" />
              <div className="relative z-10 max-w-md px-6 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-amber-brand/20 text-amber-brand ring-1 ring-amber-brand/50">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <p className="mt-4 text-sm leading-relaxed text-white/85">{comingSoon}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
