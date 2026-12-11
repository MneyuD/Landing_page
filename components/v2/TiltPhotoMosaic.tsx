"use client";
import type { Dict } from "@/lib/dict";
import type { V2Photo } from "./ApertureHero";

/**
 * Thẻ ảnh đơn có hiệu ứng nghiêng 3D theo vị trí con trỏ + vệt sáng phản chiếu lướt qua mặt ảnh
 */
function TiltCard({
  photo,
  spanClass,
  onOpenPhoto,
}: {
  photo: V2Photo;
  spanClass: string;
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 11;
    const ry = (px - 0.5) * 11;
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const handleLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
  };

  return (
    <button
      type="button"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={(e) => onOpenPhoto(photo.src, e.currentTarget.getBoundingClientRect())}
      className={`group relative cursor-zoom-in overflow-hidden rounded-[24px] bg-navy-950 text-left shadow-[0_18px_46px_rgba(11,37,69,.12)] transition-[transform,box-shadow] duration-200 ease-out will-change-transform hover:z-10 hover:shadow-[0_28px_70px_rgba(11,37,69,.22)] ${spanClass}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.caption}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      {/* Vệt ánh sáng specular chạy theo chuột */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle 240px at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,.28), transparent 70%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
        <span className="text-sm font-bold leading-snug sm:text-base">{photo.caption}</span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 text-xs font-bold backdrop-blur transition group-hover:bg-amber-brand group-hover:text-navy-950">
          ↗
        </span>
      </div>
    </button>
  );
}

export default function TiltPhotoMosaic({
  t,
  photos,
  onOpenPhoto,
}: {
  t: Dict;
  photos: V2Photo[];
  onOpenPhoto: (src: string, rect: DOMRect | null) => void;
}) {
  const spans = [
    "md:col-span-7 h-[280px] sm:h-[360px]",
    "md:col-span-5 h-[280px] sm:h-[360px]",
    "md:col-span-4 h-[260px] sm:h-[310px]",
    "md:col-span-4 h-[260px] sm:h-[310px]",
    "md:col-span-4 h-[260px] sm:h-[310px]",
    "md:col-span-5 h-[280px] sm:h-[340px]",
    "md:col-span-7 h-[280px] sm:h-[340px]",
  ];

  return (
    <section id="thu-vien-v2" className="scroll-mt-16 bg-[#f6f4ef] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">{t.v2.mosaicEyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 md:text-4xl">
              {t.v2.mosaicTitle}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            {t.stats.slice(0, 3).map((st) => (
              <div key={st.label} className="text-right">
                <div className="text-2xl font-extrabold tabular-nums text-navy-900">{st.value}</div>
                <div className="text-[11px] font-semibold text-slate-500">{st.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-12">
          {photos.slice(0, spans.length).map((photo, idx) => (
            <TiltCard
              key={photo.src}
              photo={photo}
              spanClass={spans[idx]}
              onOpenPhoto={onOpenPhoto}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
