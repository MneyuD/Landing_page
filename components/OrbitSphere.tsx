"use client";
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";

export type SphereItem = { thumb: string; full: string; caption: string };
export type OrbitSphereHandle = { focusImage: (idx: number) => void };

// Phân bổ đều theo xoắn ốc Fibonacci (52 ô) để quả cầu đầy đặn, cân đối
const TILE_COUNT = 52;
const TILE_RATIO = 1.36;
const AUTO_SPEED = 6.5; // độ/giây khi tự xoay ở chế độ tổng quan
const P = 1400;
const DEG = Math.PI / 180;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/**
 * Quả cầu ảnh 3D đồng bộ với khung trình chiếu:
 * - activeIndex !== null: tự xoay đưa ảnh đang trình chiếu ra chính diện và làm nổi bật thẻ đó
 * - Rê chuột: chậm nhịp xoay, nâng thẻ nổi hẳn về phía trước (không bị cắt góc)
 * - Bấm/chạm vào thẻ: gọi onSelect để chọn ngay ảnh đó
 */
const OrbitSphere = forwardRef<OrbitSphereHandle, {
  items: SphereItem[];
  size?: number;
  activeIndex?: number | null;
  onHoverChange?: (idx: number | null) => void;
  onSelect?: (idx: number, rect: DOMRect) => void;
}>(function OrbitSphere({ items, size = 0.39, activeIndex = null, onHoverChange, onSelect }, ref) {
  const stage = useRef<HTMLDivElement>(null);
  const globe = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLDivElement | null)[]>([]);
  const api = useRef<OrbitSphereHandle>({ focusImage: () => {} });
  const syncActiveRef = useRef<(idx: number | null) => void>(() => {});
  const activePropRef = useRef<number | null>(activeIndex);
  activePropRef.current = activeIndex;
  const hoverCb = useRef(onHoverChange);
  hoverCb.current = onHoverChange;
  const selectCb = useRef(onSelect);
  selectCb.current = onSelect;
  const sizeRef = useRef(size);
  sizeRef.current = size;
  const relayoutRef = useRef<() => void>(() => {});

  useImperativeHandle(ref, () => ({ focusImage: (i) => api.current.focusImage(i) }), []);

  const points = useMemo(() => {
    const out: { lat: number; lon: number; idx: number }[] = [];
    const n = items.length || 1;
    const step = n % 7 !== 0 ? 7 : 5;
    for (let k = 0; k < TILE_COUNT; k++) {
      const y = (1 - ((k + 0.5) / TILE_COUNT) * 2) * 0.93;
      const lat = Math.asin(y) / DEG;
      const lon = ((k * GOLDEN_ANGLE) / DEG) % 360;
      const idx = (k * step) % n;
      out.push({ lat, lon, idx });
    }
    return out;
  }, [items.length]);

  useEffect(() => {
    const el = stage.current;
    const g = globe.current;
    const c = core.current;
    if (!el || !g) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const AUTO = reduce ? 0 : AUTO_SPEED;

    let R0 = 210;
    let rx = -10;
    let ry = 18;
    let vx = 0;
    let vy = AUTO;
    let targetRX: number | null = null;
    let targetRY: number | null = null;
    let activeTile = -1;
    let dragging = false;
    let moved = 0;
    let lx = 0;
    let ly = 0;
    let downTile = -1;
    let hoverTile = -1;
    let raf = 0;
    let last = performance.now();

    const vx0 = new Float32Array(points.length);
    const vy0 = new Float32Array(points.length);
    const vz0 = new Float32Array(points.length);
    points.forEach((p, i) => {
      const la = p.lat * DEG;
      const lo = p.lon * DEG;
      vx0[i] = Math.sin(lo) * Math.cos(la);
      vy0[i] = Math.sin(la);
      vz0[i] = Math.cos(lo) * Math.cos(la);
    });

    const lastOp = new Float32Array(points.length).fill(-1);
    const zAfter = (i: number, ax: number, ay: number) => {
      const sy = Math.sin(ay * DEG);
      const cy = Math.cos(ay * DEG);
      const sx = Math.sin(ax * DEG);
      const cx = Math.cos(ax * DEG);
      const z1 = -vx0[i] * sy + vz0[i] * cy;
      return vy0[i] * sx + z1 * cx;
    };

    const layout = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      R0 = Math.max(76, Math.min(w, h) * sizeRef.current);
      const tileW = Math.max(34, Math.min(96, R0 * 0.39));
      el.style.setProperty("--r", `${R0.toFixed(1)}px`);
      el.style.setProperty("--tw", `${tileW.toFixed(1)}px`);
      el.style.setProperty("--th", `${(tileW / TILE_RATIO).toFixed(1)}px`);
      if (c) {
        const d = R0 * 1.92;
        c.style.width = `${d.toFixed(1)}px`;
        c.style.height = `${d.toFixed(1)}px`;
      }
    };
    relayoutRef.current = layout;
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);

    const nearestAngle = (target: number, cur: number) => {
      while (target - cur > 180) target -= 360;
      while (target - cur < -180) target += 360;
      return target;
    };

    const focusBestTile = (idx: number | null) => {
      if (activeTile >= 0) {
        tiles.current[activeTile]?.classList.remove("is-active");
        activeTile = -1;
      }
      if (idx === null) {
        targetRX = targetRY = null;
        return;
      }
      let best = -1;
      let bz = -2;
      points.forEach((p, j) => {
        if (p.idx === idx) {
          const z = zAfter(j, rx, ry);
          if (z > bz) {
            bz = z;
            best = j;
          }
        }
      });
      if (best >= 0) {
        activeTile = best;
        tiles.current[best]?.classList.add("is-active");
        const p = points[best];
        targetRY = nearestAngle(-p.lon, ry);
        targetRX = zAfter(best, p.lat, targetRY) >= zAfter(best, -p.lat, targetRY) ? p.lat : -p.lat;
      }
    };

    api.current = { focusImage: (idx) => focusBestTile(idx) };
    syncActiveRef.current = focusBestTile;

    // Nếu mount ở trạng thái đã có activeIndex
    if (activePropRef.current !== null) {
      focusBestTile(activePropRef.current);
    }

    const setHover = (i: number) => {
      if (i === hoverTile) return;
      if (hoverTile >= 0) tiles.current[hoverTile]?.classList.remove("is-hover");
      hoverTile = i;
      if (hoverTile >= 0) tiles.current[hoverTile]?.classList.add("is-hover");
      el.dataset.hover = hoverTile >= 0 ? "1" : "0";
      hoverCb.current?.(hoverTile >= 0 ? points[hoverTile].idx : null);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (targetRX !== null && targetRY !== null && !dragging) {
        // Bám mượt về góc của ảnh đang trình chiếu; dao động nhẹ tinh tế để quả cầu vẫn có nhịp sống
        const swayY = activeTile >= 0 && !reduce ? Math.sin(now / 1500) * 5 : 0;
        const swayX = activeTile >= 0 && !reduce ? Math.cos(now / 1900) * 2.5 : 0;
        const a = 1 - Math.exp(-5.5 * dt);
        rx += (targetRX + swayX - rx) * a;
        ry += (targetRY + swayY - ry) * a;
        vx = vy = 0;
      } else if (!dragging) {
        const targetSpeed = hoverTile >= 0 ? AUTO * 0.12 : AUTO;
        vy += (targetSpeed - vy) * (1 - Math.exp(-3.5 * dt));
        vx *= Math.exp(-4.5 * dt);
        rx += vx * dt;
        ry += vy * dt;
        rx += (-10 - rx) * (1 - Math.exp(-0.7 * dt));
      }

      rx = Math.max(-72, Math.min(72, rx));
      g.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;

      for (let i = 0; i < points.length; i++) {
        const z = zAfter(i, rx, ry);
        const op =
          i === hoverTile || i === activeTile
            ? 1
            : Math.max(0, Math.min(1, (z + 0.08) / 0.52));
        if (Math.abs(op - lastOp[i]) > 0.012) {
          lastOp[i] = op;
          const t = tiles.current[i];
          if (t) {
            const card = t.firstElementChild as HTMLElement | null;
            if (card) card.style.opacity = op.toFixed(2);
            t.dataset.front = z > 0.2 ? "1" : "0";
          }
        }
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const tileAt = (x: number, y: number) => {
      const node = (document.elementFromPoint(x, y) as HTMLElement | null)?.closest?.("[data-tile]") as HTMLElement | null;
      return node && node.dataset.front === "1" && el.contains(node) ? Number(node.dataset.tile) : -1;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || dragging) return;
      setHover(tileAt(e.clientX, e.clientY));
    };

    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setHover(-1);
    };

    const onDown = (e: PointerEvent) => {
      moved = 0;
      lx = e.clientX;
      ly = e.clientY;
      downTile = tileAt(e.clientX, e.clientY);
      targetRX = targetRY = null;
      dragging = true;
      vx = vy = 0;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };

    const onDrag = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      lx = e.clientX;
      ly = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 6 && hoverTile >= 0) setHover(-1);
      ry += dx * 0.32;
      rx -= dy * 0.32;
      vy = dx * 16;
      vx = -dy * 16;
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "";
      if (moved < 8 && downTile >= 0) {
        const node = tiles.current[downTile];
        if (node) {
          selectCb.current?.(points[downTile].idx, node.getBoundingClientRect());
        }
      }
      downTile = -1;
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onDrag);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onDrag);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [points]);

  // Đồng bộ góc xoay quả cầu khi activeIndex từ khung trình chiếu thay đổi
  useEffect(() => {
    syncActiveRef.current(activeIndex);
  }, [activeIndex]);

  // Cập nhật bán kính mượt khi thay đổi tỉ lệ size mà không reset vòng xoay
  useEffect(() => {
    relayoutRef.current();
  }, [size]);

  return (
    <div
      ref={stage}
      data-hover="0"
      className="orbit-stage absolute inset-0 cursor-grab touch-none select-none overflow-visible"
      style={{ perspective: `${P}px` }}
    >
      {/* Lõi cầu mềm + lưới kinh vĩ tuyến mảnh */}
      <div
        ref={core}
        aria-hidden
        className="orbit-core pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
      >
        <svg viewBox="0 0 200 200" className="h-full w-full opacity-50">
          <circle cx="100" cy="100" r="99" fill="none" stroke="rgba(11,37,69,0.12)" strokeWidth="0.8" />
          <ellipse cx="100" cy="100" rx="99" ry="34" fill="none" stroke="rgba(11,37,69,0.09)" strokeWidth="0.7" />
          <ellipse cx="100" cy="100" rx="99" ry="68" fill="none" stroke="rgba(11,37,69,0.06)" strokeWidth="0.7" />
          <ellipse cx="100" cy="100" rx="38" ry="99" fill="none" stroke="rgba(11,37,69,0.08)" strokeWidth="0.7" />
          <ellipse cx="100" cy="100" rx="74" ry="99" fill="none" stroke="rgba(11,37,69,0.06)" strokeWidth="0.7" />
        </svg>
      </div>

      {/* Các thẻ ảnh trên mặt cầu */}
      <div
        ref={globe}
        className="absolute left-1/2 top-1/2 h-0 w-0 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {points.map((p, i) => (
          <div
            key={i}
            data-tile={i}
            ref={(n) => { tiles.current[i] = n; }}
            className="orbit-tile absolute left-0 top-0"
            style={{
              width: "var(--tw)",
              height: "var(--th)",
              transformStyle: "preserve-3d",
              transform: `translate(-50%,-50%) rotateY(${p.lon.toFixed(2)}deg) rotateX(${(-p.lat).toFixed(2)}deg) translateZ(var(--r))`,
            }}
          >
            <div className="orbit-card pointer-events-none absolute -inset-[14px] p-[14px]">
              <div className="orbit-frame h-full w-full rounded-[11px] border-2 border-white bg-white p-[2px] shadow-[0_6px_16px_rgba(11,37,69,0.16)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={items[p.idx].thumb}
                  alt={items[p.idx].caption}
                  draggable={false}
                  decoding="async"
                  className="h-full w-full rounded-[7px] object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default OrbitSphere;
