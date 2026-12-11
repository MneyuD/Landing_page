import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Photo from "@/components/Photo";
import QuoteForm from "@/components/QuoteForm";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import SphereHero from "@/components/SphereHero";
import ResultsArch from "@/components/ResultsArch";
import ScrollReveal from "@/components/ScrollReveal";
import { dicts } from "@/lib/dict";
import { isLocale, locales, site, projectImages, clients } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const serviceIcons = [
  // 1 nội địa: container
  "M3 8h18v10H3zM7 8v10M11 8v10M15 8v10M19 8v10",
  // 2 đặc thù: quả địa cầu + mũi tên
  "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18",
  // 3 mooc ben: xe ben
  "M2 16V9h9l2 3h4l3 3v1zM2 9l3-4h6l-0 4M6 19a2 2 0 100-4 2 2 0 000 4zM16 19a2 2 0 100-4 2 2 0 000 4z",
  // 4 mooc sàn: xe + kiện hàng
  "M2 15h20v2H2zM4 15V9h7v6M13 15v-4h6l2 4M6 20a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM18 20a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
  // 5 bồn
  "M3 10a4 4 0 014-4h8a4 4 0 014 4v2a4 4 0 01-4 4H7a4 4 0 01-4-4zM19 11h2v5h-3M7 19a2 2 0 100-4 2 2 0 000 4zM15 19a2 2 0 100-4 2 2 0 000 4z",
  // 6 kho bãi
  "M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10",
  // 7 đa phương thức: tàu + xe
  "M3 15l2 5h14l2-5zM6 15V9h12v6M9 9V5h6v4M2 21c2 1 4 1 6 0s4-1 6 0 4 1 6 0",
  // 8 cảng: cần cẩu
  "M5 21V4h3v17M8 6h12l-4 4M14 6v8M12 14h4v3h-4zM3 21h18",
];


const newsPhotos = ["/images/bang-hieu-cong-ty.jpg", "/images/linh-vuc/cao-toc.jpg", "/images/linh-vuc/bai-vat-lieu.jpg"];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dicts[locale];

  return (
    <div id="top">
      <Header t={t} locale={locale} />

      {/* Nền chung cho quả cầu + khối thông số: liền một mảng, không có đường nối */}
      <div className="relative isolate overflow-hidden bg-[#f4f2ee]">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-45"
          style={{ backgroundImage: "radial-gradient(rgba(11,37,69,.12) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="pointer-events-none absolute -left-60 top-[12%] -z-10 h-[620px] w-[620px] rounded-full bg-amber-brand/12 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 top-[30%] -z-10 h-[660px] w-[660px] rounded-full bg-navy-700/8 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-[5%] -z-10 h-[520px] w-[520px] rounded-full bg-amber-brand/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-white" />
        {/* QUẢ CẦU ẢNH — bố cục 2 cột doanh nghiệp ở phần đầu trang chủ */}
        <SphereHero t={t} locale={locale} />

        {/* THÔNG SỐ — hiệu ứng vòm theo cuộn */}
        <ResultsArch t={t} />
      </div>

      {/* ABOUT */}
      <section id="gioi-thieu" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
        <div data-reveal="left">
          <a href="#gioi-thieu" data-reveal="wipe" className="group relative block aspect-video overflow-hidden rounded-xl shadow-lg">
            <Photo src="/images/linh-vuc/xe-ben-cong-truong.jpg" label={t.about.videoTitle} />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-amber-brand text-navy-950 shadow-xl transition group-hover:scale-110">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </a>
          <div data-reveal="up" style={{ ["--d" as string]: "350ms" }} className="mt-4 border-l-4 border-amber-brand pl-4">
            <div className="font-bold text-navy-900">{t.about.videoTitle}</div>
            <div className="text-sm text-slate-500">{t.about.videoCaption}</div>
          </div>
        </div>
        <div>
          <span data-reveal="fade" className="eyebrow">{t.about.eyebrow}</span>
          <h2 data-reveal="up" style={{ ["--d" as string]: "80ms" }} className="mt-4 text-3xl font-extrabold leading-tight text-navy-900 md:text-4xl">{t.about.title}</h2>
          {t.about.body.map((p, i) => <p key={i} data-reveal="up" style={{ ["--d" as string]: `${180 + i * 100}ms` }} className="mt-5 leading-relaxed text-slate-600">{p}</p>)}
          <ul className="mt-7 space-y-3">
            {t.about.points.map((p, i) => (
              <li key={p} data-reveal="right" style={{ ["--d" as string]: `${380 + i * 110}ms` }} className="flex items-start gap-3 font-semibold text-navy-900">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber-brand/20 text-sm text-amber-dark">✓</span>{p}
              </li>
            ))}
          </ul>
          <a href={`/${locale}/gioi-thieu`} data-reveal="fade" style={{ ["--d" as string]: "700ms" }} className="mt-8 inline-block font-bold text-navy-900 underline decoration-amber-brand decoration-2 underline-offset-8 hover:text-amber-dark">{t.about.more} →</a>
        </div>
      </section>

      {/* DỊCH VỤ CỦA CHÚNG TÔI */}
      <section id="linh-vuc" className="relative overflow-hidden bg-[#eef4fb] py-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#1a75bc]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-[#f28a2e]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div data-reveal="up" className="max-w-2xl">
              <span className="eyebrow">{t.services.eyebrow}</span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy-900 md:text-4xl">{t.services.title}</h2>
            </div>
            <a href="#bao-gia" data-reveal="fade" style={{ ["--d" as string]: "200ms" }} className="rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-[#f28a2e]">{t.cta} →</a>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.services.items.map((s, i) => (
              <div key={s.title} data-reveal="up" style={{ ["--d" as string]: `${(i % 4) * 90 + Math.floor(i / 4) * 160}ms` }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_10px_40px_rgba(26,117,188,.10)] ring-1 ring-[#1a75bc]/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(26,117,188,.20)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/dich-vu/dv-${i + 1}.jpg`} alt={s.title} loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full bg-white/80 px-2.5 py-1 text-xs font-extrabold text-[#1a75bc] backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="relative flex flex-1 flex-col px-6 pb-7">
                  <span className="-mt-8 grid h-14 w-14 place-items-center rounded-2xl bg-[#e4effa] text-[#1a75bc] shadow-[0_8px_20px_rgba(26,117,188,.18)] ring-4 ring-white transition duration-300 group-hover:bg-[#1a75bc] group-hover:text-white">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={serviceIcons[i]} /></svg>
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold leading-snug text-navy-900">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.desc}</p>
                  <span className="mt-auto block h-0.5 w-0 pt-0 bg-gradient-to-r from-[#f28a2e] to-[#1a75bc] transition-all duration-500 group-hover:w-20" style={{ marginTop: "1.25rem" }} />
                </div>
              </div>
            ))}
          </div>
          <div data-reveal="up" style={{ ["--d" as string]: "500ms" }} className="mt-8 flex items-center gap-3 text-sm font-semibold text-navy-800">
            <span className="rounded bg-[#f28a2e] px-2 py-0.5 text-xs text-white">2026+</span>{t.services.future}
          </div>
        </div>
      </section>

      {/* DỰ ÁN TIÊU BIỂU */}
      <section id="du-an" className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal="up" className="max-w-2xl">
            <span className="eyebrow">{t.projects.eyebrow}</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy-900 md:text-4xl">{t.projects.title}</h2>
            <p className="mt-4 text-slate-600">{t.projects.intro}</p>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3 md:grid-rows-[260px_260px_280px]">
          {t.projects.items.map((p, i) => (
            <div key={p.name} data-reveal="wipe" style={{ ["--d" as string]: `${i * 120}ms` }}
              className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "h-80 md:col-span-2 md:row-span-2 md:h-auto" : "h-64 md:h-auto"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={projectImages[i]} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/25 to-transparent" />
              <span className="absolute right-5 top-5 text-sm font-extrabold text-white/70">{String(i + 1).padStart(2, "0")}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="rounded bg-[#f28a2e] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide">{p.tag}</span>
                <h3 className={`mt-3 font-extrabold leading-snug ${i === 0 ? "text-2xl md:text-3xl" : "text-lg"}`}>{p.name}</h3>
                <p className="mt-1 text-sm text-white/70">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* KHÁCH HÀNG TIÊU BIỂU — logo chạy ngang */}
      <section className="overflow-hidden bg-sand py-24">
        <div data-reveal="up" className="mx-auto max-w-7xl px-6 text-center">
          <span className="eyebrow">{t.clients.eyebrow}</span>
          <h2 className="mt-3 text-3xl font-extrabold text-navy-900 md:text-4xl">{t.clients.title}</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {t.clients.groups.map((g, gi) => (
              <span key={g} className="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-navy-800 shadow-sm ring-1 ring-black/5">
                <span className={`h-2 w-2 rounded-full ${["bg-[#f28a2e]", "bg-[#1a75bc]", "bg-[#e5232a]"][gi]}`} />{g}
              </span>
            ))}
          </div>
        </div>
        <div data-reveal="fade" style={{ ["--d" as string]: "200ms" }} className="mt-14 space-y-6">
          {[clients.filter((c) => c.group !== 1), clients.filter((c) => c.group === 1)].map((row, ri) => (
            <div key={ri} className="marquee">
              <div className={`marquee-track gap-6 ${ri ? "reverse" : ""}`} style={{ ["--dur" as string]: `${row.length * 4}s` }}>
                {[...row, ...row].map((c, i) => (
                  <div key={i} title={c.name} aria-hidden={i >= row.length}
                    className="group flex h-24 w-48 shrink-0 items-center justify-center rounded-2xl bg-white px-6 py-4 shadow-[0_8px_30px_rgba(11,37,69,.06)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(242,138,46,.2)] hover:ring-[#f28a2e]/40">
                    {c.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/images/doi-tac/${c.logo}`} alt={c.name} loading="lazy" className="max-h-full max-w-full object-contain grayscale-[35%] transition duration-300 group-hover:grayscale-0" />
                    ) : (
                      <span className="text-center text-sm font-extrabold leading-tight text-navy-800">{locale === "zh" && c.zh ? c.zh : c.name}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWS */}
      <section id="tin-tuc" className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal="up">
            <span className="eyebrow">{t.news.eyebrow}</span>
            <h2 className="mt-4 text-3xl font-extrabold text-navy-900 md:text-4xl">{t.news.title}</h2>
          </div>
          <a href="#tin-tuc" className="font-bold text-navy-900 hover:text-amber-dark">{t.news.all} →</a>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {t.news.items.map((n, i) => (
            <a key={n.title} href="#tin-tuc" data-reveal="up" style={{ ["--d" as string]: `${i * 140}ms` }} className="group">
              <div data-reveal="wipe" style={{ ["--d" as string]: `${i * 140 + 80}ms` }} className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <div className="h-full transition duration-500 group-hover:scale-105"><Photo src={newsPhotos[t.news.items.indexOf(n)]} label={t.news.sample} /></div>
                <span className="absolute left-4 top-4 rounded bg-white px-3 py-1.5 text-center text-xs font-bold text-navy-900 shadow">{n.date}</span>
              </div>
              <div className="mt-5 text-xs font-bold uppercase tracking-wider text-amber-dark">{n.cat}</div>
              <h3 className="mt-2 text-lg font-bold leading-snug text-navy-900 group-hover:text-amber-dark">{n.title}</h3>
              <span className="mt-3 block h-0.5 w-0 bg-gradient-to-r from-[#f28a2e] to-[#1a75bc] transition-all duration-500 group-hover:w-24" />
            </a>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section id="bao-gia" className="relative overflow-hidden bg-navy-900 py-24 text-white">
        <div className="absolute -right-40 -top-40 h-[480px] w-[480px] animate-[fx-spin_40s_linear_infinite] rounded-full border-[60px] border-dashed border-white/5" />
        <div className="absolute -bottom-32 -left-32 h-[360px] w-[360px] rounded-full bg-[#f28a2e]/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-5">
          <div data-reveal="left" className="lg:col-span-2">
            <span className="eyebrow !text-amber-brand">{t.quote.eyebrow}</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">{t.quote.title}</h2>
            <p className="mt-5 leading-relaxed text-white/70">{t.quote.desc}</p>
            <div className="mt-10 rounded-xl bg-white/5 p-6 ring-1 ring-white/10">
              <div className="text-sm text-white/60">{t.quote.callUs}</div>
              <a href={site.hotlineHref} className="mt-1 flex items-center gap-3 text-3xl font-extrabold text-amber-brand">
                <span className="relative flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-brand opacity-75" /><span className="relative inline-flex h-3 w-3 rounded-full bg-amber-brand" /></span>
                {site.hotline}
              </a>
              <a href={`mailto:${site.email}`} className="mt-2 block text-white/80">{site.email}</a>
            </div>
          </div>
          <div data-reveal="right" style={{ ["--d" as string]: "120ms" }} className="rounded-2xl bg-white p-7 text-ink shadow-2xl md:p-9 lg:col-span-3">
            <QuoteForm t={t.quote} />
          </div>
        </div>
      </section>

      <Footer t={t} locale={locale} />

      <FloatingContact t={t.float} />
      <ScrollReveal />
    </div>
  );
}
