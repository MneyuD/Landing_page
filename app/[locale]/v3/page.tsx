import type { Metadata } from "next";
import { notFound } from "next/navigation";
import V3Showcase from "@/components/v3/V3Showcase";
import V3Footer from "@/components/v3/V3Footer";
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
    title: `${t.v3.badge} — ${site.name}`,
    description: t.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/v3`])),
    },
  };
}

export default async function LandingV3Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dicts[locale];

  return (
    <div className="bg-white text-ink">
      <V3Showcase t={t} locale={locale} />

      {/* Khối báo giá nền sáng kiến trúc (tách biệt hẳn nền tối navy của V1 & V2) */}
      <section id="bao-gia" className="scroll-mt-16 bg-[#f2f1ed] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#e5232a]">
              <span className="h-[2px] w-6 bg-[#e5232a]" />
              {t.quote.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl">
              {t.quote.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
              {t.quote.desc}
            </p>

            {/* Bảng thông tin liên hệ kẻ rãnh mảnh kiểu Thụy Sĩ */}
            <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10 text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">{t.footer.hotlineLabel}</dt>
                <dd>
                  <a href={site.hotlineHref} className="text-lg font-extrabold tabular-nums text-[#e5232a] hover:text-ink">
                    {site.hotline}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="font-semibold text-ink hover:text-[#1a75bc]">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3.5">
                <dt className="shrink-0 text-xs font-bold uppercase tracking-wider text-slate-400">{t.footer.contact}</dt>
                <dd className="text-right font-medium text-slate-600">{t.footer.address}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white p-7 shadow-[0_24px_60px_rgba(11,37,69,.08)] md:p-9 lg:col-span-7">
            <QuoteForm t={t.quote} />
          </div>
        </div>
      </section>

      <V3Footer t={t} locale={locale} />
      <FloatingContact t={t.float} />
    </div>
  );
}
