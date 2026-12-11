import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import SphereHero from "@/components/SphereHero";
import { dicts } from "@/lib/dict";
import { isLocale, locales } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dicts[isLocale(locale) ? locale : "vi"];
  return { title: `${t.nav[1]} — Phan Hoàng Minh` };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dicts[locale];
  const a = t.aboutPage;

  return (
    <div id="top">
      <Header t={t} locale={locale} />

      <SphereHero t={t} locale={locale} variant="about" />

      {/* CÂU CHUYỆN + PHÁP LÝ */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2">
        <div>
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy-900 md:text-4xl">{t.about.title}</h2>
          {t.about.body.map((p, i) => <p key={i} className="mt-5 leading-relaxed text-slate-600">{p}</p>)}
          <div className="mt-8 overflow-hidden rounded-xl ring-1 ring-slate-200">
            <div className="bg-navy-900 px-5 py-3 text-sm font-bold text-white">{a.legal}</div>
            <dl>
              {a.legalRows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[130px_1fr] border-t border-slate-100 px-5 py-3 text-sm">
                  <dt className="text-slate-500">{k}</dt><dd className="font-semibold text-navy-900">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bang-hieu-cong-ty.jpg" alt={a.signboardAlt} className="h-full max-h-[560px] w-full rounded-2xl object-cover shadow-xl" />
          <div className="absolute -bottom-6 -left-6 hidden rounded-xl bg-amber-brand p-6 shadow-xl md:block">
            <div className="text-4xl font-extrabold text-navy-950">10+</div>
            <div className="text-sm font-semibold text-navy-900">{t.stats[0].label}</div>
          </div>
        </div>
      </section>

      {/* HÀNH TRÌNH */}
      <section className="bg-navy-900 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-extrabold md:text-4xl">{a.storyTitle}</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-4">
            {a.timeline.map((s, i) => (
              <li key={i} className="relative border-t-2 border-white/15 pt-8">
                <span className="absolute -top-[9px] left-0 h-4 w-4 rounded-full bg-amber-brand ring-4 ring-navy-900" />
                <div className="text-sm font-bold uppercase tracking-wider text-amber-brand">{String(i + 1).padStart(2, "0")} · {s.year}</div>
                <p className="mt-3 leading-relaxed text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* GIÁ TRỊ CỐT LÕI */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-center text-3xl font-extrabold text-navy-900 md:text-4xl">{a.valuesTitle}</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {a.values.map((v, i) => (
            <div key={v.t} className="rounded-2xl bg-sand p-8">
              <div className="text-5xl font-extrabold text-amber-brand/50">0{i + 1}</div>
              <h3 className="mt-4 text-xl font-bold text-navy-900">{v.t}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer t={t} locale={locale} />
      <FloatingContact t={t.float} />
    </div>
  );
}
