"use client";
import { useCallback, useMemo, useState } from "react";
import Lightbox from "@/components/Lightbox";
import V2Header from "./V2Header";
import ApertureHero, { type V2Photo } from "./ApertureHero";
import V2InterviewVideo from "./V2InterviewVideo";
import ProjectCurtain, { type CurtainProject } from "./ProjectCurtain";
import KineticFilmstrip from "./KineticFilmstrip";
import StackedPhotoDeck, { type DeckCard } from "./StackedPhotoDeck";
import TiltPhotoMosaic from "./TiltPhotoMosaic";
import V2Partners from "./V2Partners";
import { gallery, projectImages, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

/**
 * Phiên bản Landing Page V2 — Tập trung tối đa vào trưng bày hình ảnh & hoạt ảnh tương tác độc đáo:
 * 1. ApertureHero: khẩu độ ảnh mở tràn toàn màn hình theo cuộn + 4 ảnh vệ tinh parallax
 * 2. ProjectCurtain: rèm ảnh Accordion mở rộng từng dự án trọng điểm
 * 3. KineticFilmstrip: băng chuyền 2 hàng ảnh chạy ngược chiều + nghiêng theo gia tốc cuộn
 * 4. StackedPhotoDeck: bộ thẻ ảnh xếp chồng 3D lật theo cuộn
 * 5. TiltPhotoMosaic: lưới ảnh nghiêng 3D + vệt sáng phản chiếu theo chuột
 * Mọi ảnh đều bấm mở Lightbox nền sáng độ phân giải cao.
 */
export default function V2Showcase({ t, locale }: { t: Dict; locale: Locale }) {
  const [lightbox, setLightbox] = useState<{ index: number; origin: DOMRect | null } | null>(null);

  const { allLightboxItems, featured, curtainProjects, stripRowA, stripRowB, deckCards, mosaicPhotos } = useMemo(() => {
    const galleryPhotos: V2Photo[] = gallery.map((g) => ({
      src: g.full,
      caption: t.gallery[g.key],
    }));

    const projList: CurtainProject[] = projectImages.map((src, i) => ({
      src,
      name: t.projects.items[i]?.name ?? "",
      tag: t.projects.items[i]?.tag ?? "",
      desc: t.projects.items[i]?.desc ?? "",
    }));

    const servicePhotos: DeckCard[] = [0, 2, 3, 4, 6, 7].map((idx) => ({
      src: `/images/dich-vu/dv-${idx + 1}.jpg`,
      title: t.services.items[idx]?.title ?? "",
      desc: t.services.items[idx]?.desc ?? "",
    }));

    // 6 ảnh ngang sắc nét nhất cho sân khấu toàn màn hình mở đầu
    const heroList: V2Photo[] = [
      galleryPhotos[1], // Sân bay quốc tế Long Thành
      galleryPhotos[0], // Đội xe ben tại công trường
      galleryPhotos[3], // Bốc xếp hàng rời tại cảng
      galleryPhotos[4], // Tuyến cao tốc
      galleryPhotos[2], // Thép cuộn
      galleryPhotos[11], // Logistics đa phương thức
    ].filter(Boolean);

    // 2 hàng băng chuyền ảnh thực tế (14 ảnh đa dạng)
    const rowA: V2Photo[] = [
      galleryPhotos[0],
      galleryPhotos[2],
      galleryPhotos[3],
      galleryPhotos[5],
      galleryPhotos[7],
      { src: "/images/dich-vu/dv-2.jpg", caption: t.services.items[1]?.title ?? "" },
      { src: "/images/dich-vu/dv-6.jpg", caption: t.services.items[5]?.title ?? "" },
    ].filter((x) => Boolean(x?.src));

    const rowB: V2Photo[] = [
      galleryPhotos[1],
      galleryPhotos[4],
      galleryPhotos[6],
      galleryPhotos[8],
      galleryPhotos[9],
      galleryPhotos[10],
      galleryPhotos[11],
    ].filter((x) => Boolean(x?.src));

    // 7 ảnh cho lưới 3D Tilt Mosaic
    const mosaic: V2Photo[] = [
      galleryPhotos[11], // Logistics đa phương thức
      galleryPhotos[2],  // Thép cuộn
      galleryPhotos[6],  // Bãi vật liệu
      galleryPhotos[8],  // Tàu container
      galleryPhotos[9],  // Hàng không
      galleryPhotos[10], // Trụ sở Phan Hoàng Minh
      galleryPhotos[7],  // Bốc xếp xi măng
    ].filter(Boolean);

    // Gộp danh sách duy nhất theo đường dẫn src cho Lightbox chung toàn trang
    const seen = new Set<string>();
    const merged: { full: string; thumb: string; caption: string }[] = [];
    const add = (src: string, caption: string) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      merged.push({ full: src, thumb: src, caption });
    };
    galleryPhotos.forEach((p) => add(p.src, p.caption));
    projList.forEach((p) => add(p.src, p.name));
    t.services.items.forEach((sv, i) => add(`/images/dich-vu/dv-${i + 1}.jpg`, sv.title));

    return {
      allLightboxItems: merged,
      featured: heroList,
      curtainProjects: projList,
      stripRowA: rowA,
      stripRowB: rowB,
      deckCards: servicePhotos,
      mosaicPhotos: mosaic,
    };
  }, [t]);

  const openPhoto = useCallback(
    (src: string, origin: DOMRect | null) => {
      const idx = allLightboxItems.findIndex((it) => it.full === src);
      setLightbox({ index: idx >= 0 ? idx : 0, origin });
    },
    [allLightboxItems],
  );

  return (
    <>
      <V2Header t={t} locale={locale} />
      <ApertureHero t={t} featured={featured} onOpenPhoto={openPhoto} />
      <V2InterviewVideo t={t} />
      <ProjectCurtain t={t} projects={curtainProjects} onOpenPhoto={openPhoto} />
      <KineticFilmstrip t={t} rowA={stripRowA} rowB={stripRowB} onOpenPhoto={openPhoto} />
      <StackedPhotoDeck t={t} cards={deckCards} onOpenPhoto={openPhoto} />
      <TiltPhotoMosaic t={t} photos={mosaicPhotos} onOpenPhoto={openPhoto} />
      <V2Partners t={t} locale={locale} />

      {lightbox && (
        <Lightbox
          items={allLightboxItems}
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
