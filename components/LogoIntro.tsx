"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Hiệu ứng mở đầu: hiện logo Phan Hoàng Minh → chấm đỏ hoá thành quả cầu ảnh →
 * cả logo phóng to, quả cầu nở ra kích thước thật, 2 vòng cam/xanh bung ra rồi tan dần.
 * children = quả cầu (khung toàn màn hình, tâm cầu ở giữa).
 */
const RING_RATIO = 3.0852;  // cạnh ảnh logo-ring.png / đường kính chấm đỏ
const LOGO_DOT = 92;        // đường kính chấm đỏ lúc hiện logo (px)
const T = { pop: 150, morph: 1000, zoom: 1500, done: 3200 }; // mốc thời gian (ms)

export default function LogoIntro({ size, children, onDone }: {
  size: number;                 // bán kính cầu / cạnh ngắn khung (giống OrbitSphere)
  children: ReactNode;
  onDone?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [D, setD] = useState(0);   // đường kính quả cầu thật (px)
  const [phase, setPhase] = useState<0 | 1 | 2 | 3 | 4>(0); // 0 chưa đo, 1 logo, 2 chấm→cầu, 3 phóng to, 4 xong
  const doneCb = useRef(onDone);
  doneCb.current = onDone;

  useEffect(() => {
    const el = box.current!;
    const measure = () => setD(Math.min(el.clientWidth, el.clientHeight) * size * 2);
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setPhase(4); doneCb.current?.(); return () => ro.disconnect(); }
    const ids = [
      setTimeout(() => setPhase(1), T.pop),
      setTimeout(() => setPhase(2), T.morph),
      setTimeout(() => setPhase(3), T.zoom),
      setTimeout(() => { setPhase(4); doneCb.current?.(); }, T.done),
    ];
    return () => { ids.forEach(clearTimeout); ro.disconnect(); };
  }, [size]);

  const s0 = D ? LOGO_DOT / D : 0.1;              // tỉ lệ lúc là logo
  const scale = phase >= 3 ? 1 : phase === 0 ? s0 * 0.7 : s0;
  const zoomEase = "cubic-bezier(.7,0,.2,1)";

  return (
    <div ref={box} className="absolute inset-0">
      <div className="absolute inset-0"
        style={{
          transform: `scale(${scale})`,
          opacity: phase === 0 ? 0 : 1,
          transition: phase >= 3
            ? `transform ${T.done - T.zoom}ms ${zoomEase}`
            : "transform 700ms cubic-bezier(.2,1.4,.4,1), opacity 500ms ease",
          pointerEvents: phase >= 4 ? "auto" : "none",
          willChange: phase < 4 ? "transform" : undefined,
        }}>
        {/* quả cầu: hiện dần thay cho chấm đỏ */}
        <div className="absolute inset-0" style={{ opacity: phase >= 2 ? 1 : 0, transition: "opacity 600ms ease" }}>
          {children}
        </div>

        {/* chấm đỏ của logo */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: D, height: D, translate: "-50% -50%",
            background: "radial-gradient(circle at 38% 34%, #ff5a5f, #ed1c24 55%, #c3121a)",
            opacity: phase >= 2 ? 0 : 1,
            scale: phase >= 2 ? "1.08" : "1",
            transition: "opacity 600ms ease, scale 600ms ease",
          }} />

        {/* 2 vòng cam – xanh của logo: bung ra rồi tan */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-ring.svg" alt="" aria-hidden draggable={false}
          className="pointer-events-none absolute left-1/2 top-1/2 max-w-none select-none"
          style={{
            width: D * RING_RATIO, height: D * RING_RATIO, translate: "-50% -50%",
            opacity: phase >= 3 ? 0 : 1,
            rotate: phase >= 3 ? "-14deg" : "0deg",
            transition: phase >= 3 ? `opacity 900ms ease 350ms, rotate ${T.done - T.zoom}ms ${zoomEase}` : "none",
          }} />
      </div>

      {/* tên công ty dưới logo lúc mở đầu */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 text-center"
        style={{
          translate: `-50% ${LOGO_DOT * RING_RATIO * 0.5}px`,
          opacity: phase === 1 || phase === 2 ? 1 : 0,
          transition: "opacity 450ms ease",
        }}>
        <div className="whitespace-nowrap text-[13px] font-bold tracking-[.18em] text-navy-800 md:text-base">CÔNG TY TNHH SX TM DV VẬN TẢI</div>
        <div className="mt-1 whitespace-nowrap text-2xl font-extrabold tracking-[.16em] text-navy-900 md:text-[34px]">PHAN HOÀNG MINH</div>
        <div className="mt-2 text-[11px] font-semibold uppercase tracking-[.3em] text-slate-500">Vận tải · Vật liệu · Dự án</div>
      </div>
    </div>
  );
}
