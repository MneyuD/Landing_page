"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type LightboxItem = { full: string; thumb: string; caption: string };

/** Xem ảnh lớn nền sáng (không phủ đen tối): phóng to mượt từ vị trí ảnh được bấm, hỗ trợ phím ← → / Esc */
export default function Lightbox({
  items, index, origin, onChange, onClose, labels,
}: {
  items: LightboxItem[]; index: number; origin: DOMRect | null;
  onChange: (i: number) => void; onClose: () => void;
  labels: { close: string; prev: string; next: string };
}) {
  const frame = useRef<HTMLDivElement>(null);
  const activeThumb = useRef<HTMLButtonElement>(null);
  const first = useRef(true);
  const [closing, setClosing] = useState(false);
  const n = items.length;
  const go = useCallback((d: number) => onChange((index + d + n) % n), [index, n, onChange]);

  const close = useCallback(() => {
    const el = frame.current;
    setClosing(true);
    if (el && origin && first.current === false) {
      const r = el.getBoundingClientRect();
      const anim = el.animate(
        [
          { transform: "none", opacity: 1 },
          {
            transform: `translate(${origin.left + origin.width / 2 - (r.left + r.width / 2)}px, ${origin.top + origin.height / 2 - (r.top + r.height / 2)}px) scale(${origin.width / r.width})`,
            opacity: 0.15,
          },
        ],
        { duration: 280, easing: "cubic-bezier(.4,0,.2,1)" },
      );
      anim.onfinish = onClose;
    } else {
      setTimeout(onClose, 180);
    }
  }, [origin, onClose]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [close, go]);

  useEffect(() => {
    activeThumb.current?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [index]);

  const zoomIn = () => {
    const el = frame.current;
    if (!el || !first.current) return;
    first.current = false;
    if (!origin) return;
    const r = el.getBoundingClientRect();
    el.animate(
      [
        {
          transform: `translate(${origin.left + origin.width / 2 - (r.left + r.width / 2)}px, ${origin.top + origin.height / 2 - (r.top + r.height / 2)}px) scale(${origin.width / r.width})`,
          opacity: 0.6,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
  };
  useLayoutEffect(() => {
    zoomIn();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const item = items[index];
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[200] flex flex-col transition-opacity duration-250 ${closing ? "opacity-0" : "opacity-100"}`}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
    >
      {/* Nền kính mờ sáng nhẹ đồng bộ trang web (không dùng nền đen tối) */}
      <div
        className="absolute inset-0 bg-[#f4f2ee]/65 backdrop-blur-md"
        onClick={close}
      />

      {/* Thanh điều khiển trên */}
      <div className="relative z-10 flex items-center justify-between px-5 py-4 md:px-8">
        <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-bold tabular-nums text-navy-900 shadow-[0_8px_24px_rgba(11,37,69,.10)] ring-1 ring-navy-900/10">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button
          onClick={close}
          aria-label={labels.close}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/95 text-2xl leading-none text-navy-900 shadow-[0_8px_24px_rgba(11,37,69,.12)] ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950"
        >
          ×
        </button>
      </div>

      {/* Khu vực ảnh phóng to */}
      <div
        className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 md:px-24"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <button
          onClick={() => go(-1)}
          aria-label={labels.prev}
          className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-2xl text-navy-900 shadow-[0_10px_28px_rgba(11,37,69,.14)] ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950 md:grid"
        >
          ‹
        </button>

        <figure className="flex max-h-full flex-col items-center">
          <div
            ref={frame}
            className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_28px_80px_rgba(11,37,69,.22)] ring-1 ring-navy-900/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={item.full}
              src={item.full}
              alt={item.caption}
              className="max-h-[68vh] w-auto max-w-[min(88vw,1360px)] rounded-xl object-contain animate-[lb-fade_.3s_ease]"
            />
          </div>
          <figcaption className="mt-4 inline-flex max-w-[90vw] items-center gap-2.5 rounded-full bg-white/95 px-5 py-2 text-center text-sm font-bold text-navy-900 shadow-[0_10px_28px_rgba(11,37,69,.12)] ring-1 ring-navy-900/10 md:text-base">
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber-brand" />
            <span className="truncate">{item.caption}</span>
          </figcaption>
        </figure>

        <button
          onClick={() => go(1)}
          aria-label={labels.next}
          className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-2xl text-navy-900 shadow-[0_10px_28px_rgba(11,37,69,.14)] ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950 md:grid"
        >
          ›
        </button>
      </div>

      {/* Dải ảnh nhỏ bên dưới */}
      <div className="relative z-10 flex justify-center px-4 pb-5 pt-2">
        <div className="flex max-w-[92vw] gap-2 overflow-x-auto rounded-2xl bg-white/85 p-2 shadow-[0_10px_30px_rgba(11,37,69,.10)] ring-1 ring-navy-900/10 backdrop-blur">
          {items.map((it, i) => (
            <button
              key={`${it.full}-${i}`}
              ref={i === index ? activeThumb : null}
              onClick={() => onChange(i)}
              aria-label={it.caption}
              className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg ring-2 transition md:h-14 md:w-20 ${
                i === index
                  ? "ring-amber-brand opacity-100"
                  : "ring-transparent opacity-55 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.thumb} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
