"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "./Photo";

export type Slide = { src?: string; caption: string };

// Banner ảnh lướt ngang: tự chuyển sau `interval` ms, bấm mũi tên / chấm, vuốt trên điện thoại
export default function HeroSlider({ slides, interval = 3000 }: { slides: Slide[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    const id = setTimeout(() => go(i + 1), interval);
    return () => clearTimeout(id);
  }, [i, paused, n, interval, go]);

  return (
    <div className="absolute inset-0"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
        touchX.current = null;
      }}>
      <div className="flex h-full transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
        style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, k) => (
          <div key={k} className="h-full w-full shrink-0" aria-hidden={k !== i}>
            <Photo src={s.src} label={s.caption} />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/10" />

      {n > 1 && (
        <>
          <div className="absolute bottom-28 right-6 z-20 flex items-center gap-3 md:bottom-32 md:right-10">
            <button onClick={() => go(i - 1)} aria-label="Ảnh trước"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-navy-950/40 text-white backdrop-blur transition hover:bg-amber-brand hover:text-navy-950">‹</button>
            <span className="min-w-14 text-center text-sm font-semibold tabular-nums text-white/80">
              {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button onClick={() => go(i + 1)} aria-label="Ảnh tiếp"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-navy-950/40 text-white backdrop-blur transition hover:bg-amber-brand hover:text-navy-950">›</button>
          </div>
          <div className="absolute bottom-24 left-1/2 z-20 flex -translate-x-1/2 gap-2 md:bottom-28">
            {slides.map((_, k) => (
              <button key={k} onClick={() => go(k)} aria-label={`Ảnh ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${k === i ? "w-10 bg-amber-brand" : "w-4 bg-white/40 hover:bg-white/70"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
