"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Khung trang trí tối giản quanh quả cầu (đồng bộ nhận diện cam – xanh của logo Phan Hoàng Minh):
 * - Bóng đổ mềm dưới chân cầu tạo cảm giác vững chãi trên mặt nền
 * - 2 đường quỹ đạo mảnh lấy cảm hứng từ vòng cam – xanh trong logo (nửa sau / nửa trước tách lớp)
 * - Không dùng chòm sao, sóng radar hay sao chổi để giữ đúng phong cách doanh nghiệp hạ tầng – vận tải
 */
export default function SphereFX({
  size,
  hidden = false,
  front = false,
}: {
  size: number;
  hidden?: boolean;
  front?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const R = Math.max(76, Math.min(box.w, box.h) * size);
  const cx = box.w / 2;
  const cy = box.h / 2;

  // Tạo nửa elip mượt (front: nửa dưới/trước 0→π; back: nửa trên/sau π→2π)
  const buildArc = (k: number, flat: number, tiltDeg: number) => {
    const rx = R * k;
    const ry = R * k * flat;
    const tilt = (tiltDeg * Math.PI) / 180;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    const from = front ? 0 : Math.PI;
    const to = front ? Math.PI : Math.PI * 2;
    const steps = 40;
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const a = from + ((to - from) * i) / steps;
      const x0 = Math.cos(a) * rx;
      const y0 = Math.sin(a) * ry;
      const x = cx + x0 * ct - y0 * st;
      const y = cy + x0 * st + y0 * ct;
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  // Vòng cam & vòng xanh tinh tế ôm nhẹ lấy quả cầu
  const orangeArc = box.w ? buildArc(1.26, 0.3, -14) : "";
  const blueArc = box.w ? buildArc(1.16, 0.36, 22) : "";

  return (
    <div
      ref={root}
      aria-hidden
      className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${hidden ? "opacity-0" : "opacity-100"}`}
      style={{ ["--R" as string]: `${R}px` }}
    >
      {!front && (
        <>
          {/* Quầng sáng nền cực dịu giúp tách quả cầu khỏi nền kem */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: "calc(var(--R) * 2.35)",
              height: "calc(var(--R) * 2.35)",
              background:
                "radial-gradient(closest-side, rgba(255,255,255,.82) 38%, rgba(242,165,22,.08) 68%, rgba(26,117,188,0) 100%)",
            }}
          />
          {/* Bóng đổ mềm dưới chân cầu */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-navy-900/12 blur-2xl"
            style={{
              top: "calc(50% + var(--R) * 1.06)",
              width: "calc(var(--R) * 1.38)",
              height: "calc(var(--R) * 0.16)",
            }}
          />
        </>
      )}

      {box.w > 0 && (
        <svg className="absolute inset-0 h-full w-full" width={box.w} height={box.h}>
          <path
            d={orangeArc}
            fill="none"
            stroke="rgba(242,138,46,0.42)"
            strokeWidth={front ? 1.5 : 1.1}
            strokeLinecap="round"
            opacity={front ? 0.9 : 0.55}
          />
          <path
            d={blueArc}
            fill="none"
            stroke="rgba(26,117,188,0.34)"
            strokeWidth={front ? 1.3 : 1}
            strokeDasharray="4 6"
            strokeLinecap="round"
            opacity={front ? 0.85 : 0.5}
          />
        </svg>
      )}
    </div>
  );
}
