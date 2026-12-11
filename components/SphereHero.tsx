"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import OrbitSphere, { type OrbitSphereHandle } from "./OrbitSphere";
import SphereFX from "./SphereFX";
import Lightbox from "./Lightbox";
import { gallery, projectImages, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

const INTRO_DELAY_MS = 2200; // thời gian hiển thị phần giới thiệu ban đầu trước khi chuyển sang trình chiếu ảnh
const SLIDE_DURATION_MS = 3800; // thời gian hiển thị mỗi ảnh khi chạy lần lượt

export default function SphereHero({
  t,
  locale,
  variant = "home",
}: {
  t: Dict;
  locale: Locale;
  variant?: "home" | "about";
}) {
  const s = t.sphere;
  const items = useMemo(() => {
    const fromGallery = gallery.map((g) => ({ thumb: g.thumb, full: g.full, caption: t.gallery[g.key] }));
    const fromProjects = projectImages.map((src, i) => ({
      thumb: src,
      full: src,
      caption: t.projects.items[i]?.name ?? "",
    }));
    const fromServices = t.services.items.map((sv, i) => ({
      thumb: `/images/dich-vu/dv-${i + 1}.jpg`,
      full: `/images/dich-vu/dv-${i + 1}.jpg`,
      caption: sv.title,
    }));
    return [...fromGallery, ...fromProjects, ...fromServices];
  }, [t]);

  const sphere = useRef<OrbitSphereHandle>(null);
  const showcaseCard = useRef<HTMLDivElement>(null);

  const isHome = variant === "home";
  const [mode, setMode] = useState<"intro" | "showcase">("intro");
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [hoverShowcase, setHoverShowcase] = useState(false);
  const [hoverIntro, setHoverIntro] = useState(false);
  const [manualIntro, setManualIntro] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<{ index: number; origin: DOMRect | null } | null>(null);

  const isShowcase = isHome && mode === "showcase";
  const sphereSize = isShowcase ? 0.35 : isHome ? 0.39 : 0.37;

  const goToSlide = useCallback(
    (next: number) => {
      const total = items.length;
      if (!total) return;
      const wrapped = ((next % total) + total) % total;
      setActiveIdx((cur) => {
        if (cur !== wrapped) setPrevIdx(cur);
        return wrapped;
      });
    },
    [items.length],
  );

  // Giai đoạn 1 → 2: sau INTRO_DELAY_MS tự chuyển sang khung trình chiếu ảnh (tạm giữ nếu chuột đang ở vùng nút)
  useEffect(() => {
    if (!isHome || mode !== "intro" || manualIntro || hoverIntro) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => {
      setMode("showcase");
      setActiveIdx(0);
      setPrevIdx(null);
    }, INTRO_DELAY_MS);
    return () => clearTimeout(id);
  }, [isHome, mode, manualIntro, hoverIntro]);

  // Chạy lần lượt các ảnh khi đang ở chế độ trình chiếu
  const autoRunning = isShowcase && !paused && !hoverShowcase && !lightbox;
  useEffect(() => {
    if (!autoRunning) return;
    const id = window.setTimeout(() => {
      goToSlide(activeIdx + 1);
    }, SLIDE_DURATION_MS);
    return () => clearTimeout(id);
  }, [autoRunning, activeIdx, goToSlide]);

  const handleSphereSelect = (index: number, rect: DOMRect) => {
    if (isHome) {
      setManualIntro(false);
      setMode("showcase");
      goToSlide(index);
      return;
    }
    setLightbox({ index, origin: rect });
  };

  const openShowcaseLightbox = () => {
    const rect = showcaseCard.current?.getBoundingClientRect() ?? null;
    setLightbox({ index: activeIdx, origin: rect });
  };

  const enterShowcase = () => {
    setManualIntro(false);
    setPaused(false);
    setMode("showcase");
  };

  const backToIntro = () => {
    setManualIntro(true);
    setMode("intro");
  };

  const currentItem = items[activeIdx];
  const prevItem = prevIdx !== null ? items[prevIdx] : null;

  return (
    <section
      className={`relative isolate overflow-hidden ${isHome ? "" : "bg-[#f4f2ee]"} min-h-[calc(100svh-80px)] lg:min-h-[calc(100svh-112px)]`}
    >
      {/* Nền tinh gọn cho trang Giới thiệu */}
      {!isHome && (
        <>
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-45"
            style={{
              backgroundImage: "radial-gradient(rgba(11,37,69,.12) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[520px] w-[520px] rounded-full bg-amber-brand/12 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[420px] w-[420px] rounded-full bg-navy-700/8 blur-3xl" />
        </>
      )}

      <div
        className={`mx-auto flex min-h-[inherit] flex-col justify-center gap-6 transition-[max-width,padding] duration-700 ease-[cubic-bezier(.22,1,.36,1)] lg:flex-row lg:items-center ${
          isShowcase ? "max-w-[1640px] px-4 py-4 lg:gap-12 lg:px-8 lg:py-5" : "max-w-7xl px-6 py-8 lg:gap-10 lg:py-10"
        }`}
      >
        {/* Cột trái: Tự chuyển từ nội dung giới thiệu → khung trình chiếu ảnh phóng lớn */}
        <div
          className={`relative z-10 w-full transition-[width] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
            isShowcase ? "lg:w-[77%]" : "lg:w-[46%]"
          }`}
        >
          {isHome ? (
            !isShowcase ? (
              <div
                onMouseEnter={() => setHoverIntro(true)}
                onMouseLeave={() => setHoverIntro(false)}
                className="animate-[lb-fade_.45s_ease]"
              >
                <span className="eyebrow">{t.hero.eyebrow}</span>
                <h1 className="mt-5 text-3xl font-extrabold leading-[1.2] tracking-tight text-navy-900 sm:text-4xl lg:text-[46px] xl:text-[50px]">
                  <span className="block lg:whitespace-nowrap">{t.hero.title[0]}</span>
                  <span className="block text-amber-dark lg:whitespace-nowrap">{t.hero.title[1]}</span>
                  <span className="block lg:whitespace-nowrap">{t.hero.title[2]}</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
                  {t.hero.desc}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={`/${locale}#bao-gia`}
                    className="shine inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(11,37,69,.22)] transition hover:bg-amber-brand hover:text-navy-950"
                  >
                    {t.hero.primary}
                    <span aria-hidden>→</span>
                  </Link>
                  <Link
                    href={`/${locale}#du-an`}
                    className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white/85 px-7 py-3.5 text-sm font-bold text-navy-900 backdrop-blur transition hover:border-amber-dark hover:text-amber-dark"
                  >
                    {t.hero.secondary}
                  </Link>
                  {manualIntro && (
                    <button
                      type="button"
                      onClick={enterShowcase}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-amber-dark transition hover:bg-white/70"
                    >
                      <span className="h-2 w-2 rounded-full bg-amber-brand" />
                      {s.playShowcase}
                    </button>
                  )}
                </div>

                <div className="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-navy-900/10 pt-7">
                  {t.stats.slice(0, 3).map((st) => (
                    <div key={st.label}>
                      <div className="text-2xl font-extrabold tabular-nums tracking-tight text-navy-900 md:text-3xl">
                        {st.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold leading-snug text-slate-500">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div
                onMouseEnter={() => setHoverShowcase(true)}
                onMouseLeave={() => setHoverShowcase(false)}
                className="animate-[showcase-in_.55s_cubic-bezier(.22,1,.36,1)]"
              >
                {/* Khung hiển thị ảnh tập trung cỡ lớn (đã bỏ đếm số slide và nút báo giá) */}
                <div
                  ref={showcaseCard}
                  className="group relative overflow-hidden rounded-2xl bg-white p-2 shadow-[0_24px_70px_rgba(11,37,69,.16)] ring-1 ring-navy-900/10"
                >
                  <div
                    onClick={openShowcaseLightbox}
                    className="relative h-[280px] w-full cursor-zoom-in overflow-hidden rounded-xl bg-sand sm:h-[420px] lg:h-[min(77vh,680px)]"
                  >
                    {prevItem && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={prevItem.full}
                        alt=""
                        aria-hidden
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      key={currentItem.full + activeIdx}
                      src={currentItem.full}
                      alt={currentItem.caption}
                      className="relative h-full w-full object-cover animate-[showcase-in_.6s_cubic-bezier(.22,1,.36,1)]"
                    />

                    {/* Nút quay lại phần giới thiệu đặt gọn ở góc trái trên khung ảnh */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        backToIntro();
                      }}
                      className="absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-navy-900 shadow-md ring-1 ring-navy-900/10 backdrop-blur transition hover:bg-navy-900 hover:text-white"
                    >
                      <span aria-hidden>←</span>
                      {s.backToIntro}
                    </button>

                    {/* Nút phóng to góc phải trên */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openShowcaseLightbox();
                      }}
                      aria-label={s.expand}
                      title={s.expand}
                      className="absolute right-3.5 top-3.5 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy-900 opacity-0 shadow-md ring-1 ring-navy-900/10 backdrop-blur transition group-hover:opacity-100 hover:bg-amber-brand hover:text-navy-950"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                    </button>

                    {/* Thanh tiến trình chuyển ảnh mảnh ở đáy khung */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/30">
                      <div
                        key={`bar-${activeIdx}-${paused}`}
                        className="h-full origin-left bg-amber-brand"
                        style={{
                          animation: `showcase-bar ${SLIDE_DURATION_MS}ms linear forwards`,
                          animationPlayState: autoRunning ? "running" : "paused",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Chú thích ảnh + điều khiển chuyển tiếp */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-brand" />
                    <p
                      key={activeIdx}
                      className="truncate text-sm font-bold text-navy-900 md:text-base animate-[lb-fade_.35s_ease]"
                    >
                      {currentItem.caption}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => goToSlide(activeIdx - 1)}
                      aria-label={s.prev}
                      className="grid h-9 w-9 place-items-center rounded-full bg-white text-lg font-bold text-navy-900 shadow-sm ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? s.play : s.pause}
                      title={paused ? s.play : s.pause}
                      className="grid h-9 w-9 place-items-center rounded-full bg-white text-navy-900 shadow-sm ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950"
                    >
                      {paused ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      ) : (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                        </svg>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSlide(activeIdx + 1)}
                      aria-label={s.next}
                      className="grid h-9 w-9 place-items-center rounded-full bg-white text-lg font-bold text-navy-900 shadow-sm ring-1 ring-navy-900/10 transition hover:bg-amber-brand hover:text-navy-950"
                    >
                      ›
                    </button>
                  </div>
                </div>
              </div>
            )
          ) : (
            <>
              <nav className="mb-6 text-sm text-slate-500">
                <Link href={`/${locale}`} className="hover:text-amber-dark">
                  {t.nav[0]}
                </Link>{" "}
                / <span className="text-navy-900">{t.nav[1]}</span>
              </nav>
              <span className="eyebrow">{t.aboutPage.eyebrow}</span>
              <h1 className="mt-5 text-3xl font-extrabold leading-[1.2] tracking-tight text-navy-900 sm:text-4xl lg:text-[44px] xl:text-[48px]">
                <span className="block lg:whitespace-nowrap">{t.aboutPage.title[0]}</span>
                <span className="block text-amber-dark lg:whitespace-nowrap">{t.aboutPage.title[1]}</span>
                <span className="block lg:whitespace-nowrap">{t.aboutPage.title[2]}</span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
                {t.aboutPage.desc}
              </p>
              <Link
                href={`/${locale}#bao-gia`}
                className="shine mt-8 inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(11,37,69,.22)] transition hover:bg-amber-brand hover:text-navy-950"
              >
                {t.aboutPage.cta}
                <span aria-hidden>→</span>
              </Link>
            </>
          )}
        </div>

        {/* Cột phải: Quả cầu thu nhỏ và đẩy gọn sang mép phải */}
        <div
          className={`relative w-full transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
            isShowcase
              ? "h-[220px] sm:h-[250px] lg:ml-auto lg:h-[290px] lg:w-[21%] lg:translate-x-3"
              : "h-[400px] sm:h-[480px] lg:h-[580px] lg:w-[54%]"
          }`}
        >
          <SphereFX size={sphereSize} />
          <OrbitSphere
            ref={sphere}
            items={items}
            size={sphereSize}
            activeIndex={isShowcase ? activeIdx : null}
            onHoverChange={setHovered}
            onSelect={handleSphereSelect}
          />
          <SphereFX front size={sphereSize} />

          {/* Thanh chú thích / hướng dẫn tương tác gọn ở đáy khung cầu */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center px-1">
            <div className={`flex max-w-full items-center gap-2 rounded-full bg-white/92 font-semibold text-navy-900 shadow-[0_8px_28px_rgba(11,37,69,.12)] ring-1 ring-navy-900/8 backdrop-blur-md transition-all duration-300 ${isShowcase ? "px-3 py-1 text-[11px]" : "px-3.5 py-1.5 text-xs"}`}>
              {hovered !== null ? (
                <>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-amber-brand" />
                  <span className="truncate">{items[hovered].caption}</span>
                  <span className="ml-1 shrink-0 text-[11px] font-bold tabular-nums text-slate-400">
                    {String(hovered + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
                  </span>
                </>
              ) : (
                <>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-amber-dark"
                  >
                    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                    <path d="M21 3v6h-6" />
                  </svg>
                  <span className="hidden truncate text-slate-600 sm:inline">{s.hint}</span>
                  <span className="truncate text-slate-600 sm:hidden">{s.hintTouch}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Xem ảnh phóng to nền sáng khi bấm mở rộng từ khung trình chiếu hoặc trên trang Giới thiệu */}
      {lightbox && (
        <Lightbox
          items={items}
          index={lightbox.index}
          origin={lightbox.origin}
          onChange={(index) => {
            setLightbox((prev) => (prev ? { ...prev, index } : null));
            if (isShowcase) goToSlide(index);
          }}
          onClose={() => setLightbox(null)}
          labels={{ close: s.close, prev: s.prev, next: s.next }}
        />
      )}
    </section>
  );
}
