import type { Metadata } from "next";
import { notFound } from "next/navigation";
import V2Showcase from "@/components/v2/V2Showcase";
import V2Footer from "@/components/v2/V2Footer";
import QuoteForm from "@/components/QuoteForm";
import FloatingContact from "@/components/FloatingContact";
import { dicts } from "@/lib/dict";
import { isLocale, locales, site } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const active = isLocale(locale) ? locale : "vi";
  const t = dicts[active];
  return {
    title: `${t.v2.badge} — ${site.name}`,
    description: t.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/v2`])),
    },
  };
}

export default async function LandingV2Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dicts[locale];

  return (
    <div>
      <V2Showcase t={t} locale={locale} />

      {/* Khối báo giá tinh gọn (không dùng hình ảnh bảng hiệu, tập trung vào form bo góc mềm) */}
      <section id="bao-gia" className="relative scroll-mt-16 overflow-hidden bg-navy-900 py-20 text-white lg:py-24">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[380px] w-[380px] rounded-full bg-amber-brand/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow !text-amber-brand">{t.quote.eyebrow}</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
              {t.quote.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
              {t.quote.desc}
            </p>

            <ul className="mt-7 space-y-3">
              {t.about.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm font-semibold text-white/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-brand/20 text-xs text-amber-brand">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/[0.05] px-5 py-4 ring-1 ring-white/10">
              <div>
                <div className="text-xs text-white/55">{t.quote.callUs}</div>
                <a href={site.hotlineHref} className="mt-0.5 block text-2xl font-extrabold tabular-nums text-amber-brand transition hover:text-white">
                  {site.hotline}
                </a>
              </div>
              <a href={`mailto:${site.email}`} className="text-xs font-semibold text-white/75 underline decoration-white/25 underline-offset-4 transition hover:text-amber-brand">
                {site.email}
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-7 text-ink shadow-2xl md:p-9 lg:col-span-7">
            <QuoteForm t={t.quote} />
          </div>
        </div>
      </section>

      <V2Footer t={t} locale={locale} />
      <FloatingContact t={t.float} />
    </div>
  );
}
