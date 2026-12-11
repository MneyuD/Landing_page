"use client";
import { useCallback, useMemo, useState } from "react";
import Lightbox from "@/components/Lightbox";
import V3Header from "./V3Header";
import V3Hero, { type V3Photo } from "./V3Hero";
import V3InterviewVideo from "./V3InterviewVideo";
import V3InteractiveLens from "./V3InteractiveLens";
import V3ProjectIndex, { type V3ProjectRow } from "./V3ProjectIndex";
import V3ServiceWheel from "./V3ServiceWheel";
import V3Partners from "./V3Partners";
import type { Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

/**
 * Phiên bản V3 — Phong cách Biên tập Thụy Sĩ nền sáng (khác hoàn toàn V1 & V2):
 * 1. V3Hero: Tường 3 cột ảnh HD chạy dọc ngược chiều liên tục
 * 2. V3InteractiveLens: Khung kéo so sánh 2 mặt trận thực tế (Draggable Split Curtain)
 * 3. V3ProjectIndex: Danh mục dự án tương tác — rê chuột nổi khung ảnh trượt theo con trỏ
 * 4. V3ServiceWheel: 8 dịch vụ tự động chuyển kèm hiệu ứng mở khẩu độ tròn (Iris Bloom)
 * 5. V3Partners: Tường đối tác kẻ ô 1px trên nền trắng
 */
export default function V3Showcase({ t, locale }: { t: Dict; locale: Locale }) {
  const [lightbox, setLightbox] = useState<{ index: number; origin: DOMRect | null } | null>(null);

  const { col1, col2, col3, projects, allItems } = useMemo(() => {
    // Chỉ sử dụng bộ ảnh HD sắc nét (1600×1067 & 2000×1125) cho toàn bộ khung lớn của V3
    const hd: V3Photo[] = [
      { src: "/images/linh-vuc/san-bay-long-thanh.jpg", caption: t.gallery["san-bay-long-thanh"] },
      { src: "/images/linh-vuc/xe-ben-cong-truong.jpg", caption: t.gallery["xe-ben-cong-truong"] },
      { src: "/images/du-an/cao-toc-2.jpg", caption: t.projects.items[2]?.name ?? t.gallery["cao-toc"] },
      { src: "/images/linh-vuc/cang-boc-xep.jpg", caption: t.gallery["cang-boc-xep"] },
      { src: "/images/linh-vuc/thep-cuon.jpg", caption: t.gallery["thep-cuon"] },
      { src: "/images/linh-vuc/cao-toc.jpg", caption: t.gallery["cao-toc"] },
      { src: "/images/linh-vuc/bai-vat-lieu.jpg", caption: t.gallery["bai-vat-lieu"] },
      { src: "/images/linh-vuc/boc-xep-xi-mang.jpg", caption: t.gallery["boc-xep-xi-mang"] },
      { src: "/images/linh-vuc/tau-container.jpg", caption: t.gallery["tau-container"] },
      { src: "/images/linh-vuc/kho-hoa-chat.jpg", caption: t.gallery["kho-hoa-chat"] },
      { src: "/images/linh-vuc/hang-khong.jpg", caption: t.gallery["hang-khong"] },
    ];

    const c1 = [hd[0], hd[3], hd[6], hd[9]];
    const c2 = [hd[1], hd[4], hd[7], hd[10]];
    const c3 = [hd[2], hd[5], hd[8], hd[0]];

    const projectSources = [
      "/images/linh-vuc/san-bay-long-thanh.jpg",
      "/images/linh-vuc/cao-toc.jpg",
      "/images/du-an/cao-toc-2.jpg",
      "/images/linh-vuc/xe-ben-cong-truong.jpg",
      "/images/linh-vuc/bai-vat-lieu.jpg",
      "/images/linh-vuc/cang-boc-xep.jpg",
    ];
    const projRows: V3ProjectRow[] = t.projects.items.map((p, i) => ({
      src: projectSources[i] ?? hd[0].src,
      name: p.name,
      tag: p.tag,
      desc: p.desc,
    }));

    const seen = new Set<string>();
    const merged: { full: string; thumb: string; caption: string }[] = [];
    hd.forEach((item) => {
      if (seen.has(item.src)) return;
      seen.add(item.src);
      merged.push({ full: item.src, thumb: item.src, caption: item.caption });
    });

    return { col1: c1, col2: c2, col3: c3, projects: projRows, allItems: merged };
  }, [t]);

  const openPhoto = useCallback(
    (src: string, origin: DOMRect | null) => {
      const idx = allItems.findIndex((it) => it.full === src);
      setLightbox({ index: idx >= 0 ? idx : 0, origin });
    },
    [allItems],
  );

  return (
    <>
      <V3Header t={t} locale={locale} />
      <V3Hero t={t} col1={col1} col2={col2} col3={col3} onOpenPhoto={openPhoto} />
      <V3InterviewVideo t={t} />
      <V3InteractiveLens t={t} onOpenPhoto={openPhoto} />
      <V3ProjectIndex t={t} projects={projects} onOpenPhoto={openPhoto} />
      <V3ServiceWheel t={t} onOpenPhoto={openPhoto} />
      <V3Partners t={t} locale={locale} />

      {lightbox && (
        <Lightbox
          items={allItems}
          index={lightbox.index}
          origin={lightbox.origin}
          onChange={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
          onClose={() => setLightbox(null)}
          labels={{ close: t.sphere.close, prev: t.sphere.prev, next: t.sphere.next }}
        />
      )}
    </>
  );
}
