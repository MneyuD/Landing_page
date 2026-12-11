"use client";
import { useEffect, useRef } from "react";
import type { Dict } from "@/lib/dict";

/**
 * Khối thông số "ghép logo", tự chạy khi khối hiện ra trên màn hình:
 * 1. Nền đỏ (chấm đỏ của logo) phủ kín khối
 * 2. Thu nhỏ thành chấm tròn ở giữa
 * 3. Hai vòng cam – xanh của logo xoay vào ôm lấy chấm đỏ → thành logo hoàn chỉnh
 * 4. 4 thông số hiện ở 4 góc, đường nối vẽ vào logo, số đếm tăng dần
 */
const RING_RATIO = 3.0852; // cạnh ảnh logo-ring.png / đường kính chấm đỏ
const DURATION = 1800;     // tổng thời gian hiệu ứng (ms)
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const back = (t: number) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

export default function ResultsArch({ t }: { t: Dict }) {
  const wrap = useRef<HTMLElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLImageElement>(null);
  const stats = useRef<(HTMLDivElement | null)[]>([]);
  const nums = useRef<(HTMLSpanElement | null)[]>([]);
  const lines = useRef<SVGPathElement[]>([]);
  const lens = useRef<number[]>([]);
  const parsed = t.stats.map((s) => {
    const m = s.value.match(/^(\d+)(.*)$/);
    return m ? { n: Number(m[1]), suffix: m[2] } : { n: 0, suffix: s.value };
  });

  useEffect(() => {
    const el = wrap.current!, dt = dot.current!, rg = ring.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, prog = 0, lw = 0, lh = 0, D = 200, cx = 0, cy = 0;

    const layout = (W: number, H: number) => {
      const mobile = W < 768;
      const ringSize = mobile ? Math.min(W * 0.86, H * 0.46) : Math.min(H * 0.72, W * 0.4);
      D = ringSize / RING_RATIO;
      cx = W / 2; cy = mobile ? H * 0.1 + ringSize / 2 : H / 2;
      rg.style.width = rg.style.height = `${ringSize}px`;
      rg.style.left = `${cx}px`; rg.style.top = `${cy}px`;
      if (mobile) return;
      // đường nối từ thông số tới mép logo
      const R = ringSize * 0.47;
      const ys = [H * 0.31, H * 0.69];
      const pts = [
        [[W * 0.27, ys[0]], [W * 0.31, ys[0]], [cx - Math.sqrt(R * R - (ys[0] - cy) ** 2) * 0.98, ys[0] + (cy - ys[0]) * 0.12]],
        [[W * 0.73, ys[0]], [W * 0.69, ys[0]], [cx + Math.sqrt(R * R - (ys[0] - cy) ** 2) * 0.98, ys[0] + (cy - ys[0]) * 0.12]],
        [[W * 0.27, ys[1]], [W * 0.31, ys[1]], [cx - Math.sqrt(R * R - (ys[1] - cy) ** 2) * 0.98, ys[1] + (cy - ys[1]) * 0.12]],
        [[W * 0.73, ys[1]], [W * 0.69, ys[1]], [cx + Math.sqrt(R * R - (ys[1] - cy) ** 2) * 0.98, ys[1] + (cy - ys[1]) * 0.12]],
      ];
      pts.forEach((q, i) => {
        const l = lines.current[i];
        if (!l) return;
        l.setAttribute("d", `M${q.map((v) => v.map((n) => (isNaN(n) ? 0 : n).toFixed(1)).join(",")).join(" L")}`);
        lens.current[i] = l.getTotalLength();
        l.style.strokeDasharray = `${lens.current[i]}`;
      });
    };

    const update = () => {
      const W = el.clientWidth, H = el.clientHeight;
      if (W !== lw || H !== lh) { lw = W; lh = H; layout(W, H); }
      const p = prog;
      // 1–2. nền đỏ phủ kín → thu thành chấm tròn
      const k = ease(clamp((p - 0.08) / 0.34));
      const cover = Math.hypot(W, H) * 1.05;           // đường kính đủ phủ kín khối
      const d = cover + (D - cover) * k;
      dt.style.width = dt.style.height = `${d}px`;
      dt.style.left = `${W / 2 + (cx - W / 2) * k}px`;
      dt.style.top = `${H / 2 + (cy - H / 2) * k}px`;
      // 3. hai vòng logo xoay vào
      const r = clamp((p - 0.36) / 0.22);
      rg.style.opacity = String(clamp(r * 1.6));
      rg.style.transform = `translate(-50%,-50%) scale(${(0.55 + 0.45 * back(r)).toFixed(3)}) rotate(${(-120 * (1 - ease(r))).toFixed(1)}deg)`;
      // 4. thông số + đường nối + số đếm
      const sIn = clamp((p - 0.5) / 0.16);
      const lIn = ease(clamp((p - 0.52) / 0.2));
      const cnt = ease(clamp((p - 0.52) / 0.46));
      stats.current.forEach((s, i) => {
        if (!s) return;
        s.style.opacity = String(sIn);
        s.style.transform = `translate3d(0, ${(1 - sIn) * (i < 2 ? -20 : 20)}px, 0)`;
      });
      nums.current.forEach((n, i) => { if (n) n.textContent = `${Math.round(parsed[i].n * cnt)}${parsed[i].suffix}`; });
      lines.current.forEach((l, i) => { if (l) l.style.strokeDashoffset = String((lens.current[i] || 0) * (1 - lIn)); });
    };

    let start = 0, playing = false;
    const tick = (now: number) => {
      if (!start) start = now;
      prog = clamp((now - start) / DURATION);
      update();
      if (prog < 1) raf = requestAnimationFrame(tick); else playing = false;
    };
    const play = () => { if (playing) return; playing = true; start = 0; raf = requestAnimationFrame(tick); };
    const reset = () => { cancelAnimationFrame(raf); playing = false; prog = 0; update(); };
    prog = reduce ? 1 : 0; update();
    const io = new IntersectionObserver(([e]) => {
      if (reduce) return;
      if (e.intersectionRatio >= 0.55) { if (prog === 0) play(); }
      else if (!e.isIntersecting) reset();
    }, { threshold: [0, 0.55] });
    io.observe(el);
    const onResize = () => { lw = 0; update(); };
    window.addEventListener("resize", onResize);
    return () => { io.disconnect(); window.removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, [parsed]);

  const spots = [
    "md:left-[7%] md:top-[22%]",
    "md:right-[7%] md:top-[22%] md:text-right",
    "md:left-[7%] md:top-[60%]",
    "md:right-[7%] md:top-[60%] md:text-right",
  ];

  return (
    <section ref={wrap} className="relative h-[100svh] min-h-[640px] overflow-hidden" aria-label={t.why.eyebrow}>
      <h2 className="sr-only">{t.why.title}</h2>
      {/* chấm đỏ của logo: phủ kín → thu nhỏ */}
      <div ref={dot} className="pointer-events-none absolute rounded-full will-change-[width,height]"
        style={{
          translate: "-50% -50%", width: "200vmax", height: "200vmax", left: "50%", top: "50%",
          background: "radial-gradient(circle at 38% 32%, #ff5a5f 0%, #ed1c24 45%, #c3121a 100%)",
          boxShadow: "0 30px 80px rgba(237,28,36,.28)",
        }} />

      {/* hai vòng cam – xanh của logo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={ring} src="/logo-ring.svg" alt="" aria-hidden draggable={false}
        className="pointer-events-none absolute max-w-none select-none opacity-0" style={{ transform: "translate(-50%,-50%)" }} />

      {/* đường nối (desktop) */}
      <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block">
        {spots.map((_, i) => (
          <path key={i} ref={(n) => { if (n) lines.current[i] = n; }} fill="none"
            stroke="rgba(11,37,69,.35)" strokeWidth="1.2" strokeLinejoin="round" style={{ strokeDashoffset: 99999 }} />
        ))}
      </svg>

      {/* 4 thông số */}
      <div className="absolute inset-x-0 bottom-[7%] grid grid-cols-2 gap-x-8 gap-y-7 px-8 md:static md:block">
        {t.stats.map((s, i) => (
          <div key={s.label} ref={(n) => { stats.current[i] = n; }} className={`text-left opacity-0 md:absolute md:w-[20%] ${spots[i]}`}>
            <div className="text-4xl font-extrabold tabular-nums tracking-tight text-navy-900 md:text-6xl">
              <span ref={(n) => { nums.current[i] = n; }}>0</span>
            </div>
            <div className={`mt-3 h-px w-12 bg-gradient-to-r from-[#f28a2e] to-[#1a75bc] ${i % 2 ? "md:ml-auto" : ""}`} />
            <div className="mt-3 text-[11px] font-bold uppercase leading-snug tracking-[.16em] text-navy-800 md:text-xs md:tracking-[.2em]">{s.label}</div>
            <div className="mt-1 hidden text-[13px] text-slate-500 md:block">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
