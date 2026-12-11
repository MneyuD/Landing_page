import Link from "next/link";
import Logo from "./Logo";
import { locales, localeMeta, site, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

const navTargets = ["", "/gioi-thieu", "#linh-vuc", "#du-an", "#tin-tuc", "#bao-gia"];

export default function Footer({ t, locale }: { t: Dict; locale: Locale }) {
  const f = t.footer;
  const navItems = [
    { label: t.nav[0], href: `/${locale}${navTargets[0]}` },
    { label: t.nav[1], href: `/${locale}${navTargets[1]}` },
    { label: t.nav[2], href: `/${locale}${navTargets[2]}` },
    { label: t.nav[3], href: `/${locale}${navTargets[3]}` },
    { label: t.nav[4], href: `/${locale}${navTargets[4]}` },
    { label: t.nav[6], href: `/${locale}${navTargets[5]}` },
  ];

  return (
    <footer
      id="tuyen-dung"
      className="relative isolate overflow-hidden border-t border-navy-900/8 bg-[#f4f2ee] text-ink"
    >
      {/* Lưới chấm nhẹ đồng bộ với phần đầu trang tạo sự khép kín đầu – cuối */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(11,37,69,.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        {/* Khối Bento 3 mảng tương phản — tách biệt hoàn toàn với khối Báo giá nền tối phía trên */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Mảng 1 (Trắng tinh gọn): Nhận diện thương hiệu & pháp lý */}
          <div className="flex flex-col justify-between rounded-[28px] bg-white p-7 shadow-[0_12px_36px_rgba(11,37,69,.06)] ring-1 ring-navy-900/6 sm:p-8 lg:col-span-5">
            <div>
              <Link href={`/${locale}`} className="inline-block">
                <Logo tagline={t.tagline} />
              </Link>
              <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-slate-600">
                {f.about}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-sand px-3.5 py-1.5 text-xs font-semibold text-navy-900">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-brand" />
                {t.topbar.group}
              </span>
              <span className="inline-flex items-center rounded-full bg-sand px-3.5 py-1.5 text-xs font-semibold tabular-nums text-slate-600">
                {f.taxLabel}: {site.taxCode}
              </span>
            </div>
          </div>

          {/* Mảng 2 (Xanh nhạt thương hiệu): Lưới thẻ điều hướng tương tác 2x3 */}
          <div className="flex flex-col justify-between rounded-[28px] bg-[#e9f1fa] p-7 ring-1 ring-[#1a75bc]/12 sm:p-8 lg:col-span-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-[.16em] text-[#1a75bc]">
                {f.links}
              </h4>
              <span className="h-1.5 w-8 rounded-full bg-[#1a75bc]/30" aria-hidden />
            </div>

            <nav aria-label={f.links} className="mt-5 grid grid-cols-2 gap-2.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between gap-2 rounded-2xl bg-white px-4 py-3.5 text-sm font-bold text-navy-900 shadow-[0_4px_14px_rgba(26,117,188,.07)] ring-1 ring-navy-900/5 transition duration-200 hover:-translate-y-0.5 hover:bg-navy-900 hover:text-white"
                >
                  <span className="truncate">{item.label}</span>
                  <span
                    aria-hidden
                    className="shrink-0 text-xs text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-brand"
                  >
                    ↗
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Mảng 3 (Vàng cam thương hiệu): Trụ sở, giờ làm việc & liên hệ nhanh */}
          <div className="flex flex-col justify-between rounded-[28px] bg-amber-brand p-7 text-navy-950 shadow-[0_18px_40px_rgba(242,165,22,.24)] sm:p-8 lg:col-span-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-[.16em] text-navy-950/75">
                  {f.contact}
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-navy-950/10 text-navy-950">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
              </div>

              <p className="mt-4 text-[15px] font-bold leading-snug text-navy-950">
                {f.address}
              </p>
              <p className="mt-2.5 text-xs font-semibold text-navy-950/70">{f.hours}</p>
            </div>

            <div className="mt-6 space-y-2 border-t border-navy-950/12 pt-4 text-sm">
              <a
                href={site.hotlineHref}
                className="block font-extrabold tabular-nums text-navy-950 transition hover:opacity-75"
              >
                {site.hotline}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block truncate text-xs font-semibold text-navy-950/80 underline decoration-navy-950/30 underline-offset-4 transition hover:text-navy-950"
              >
                {site.email}
              </a>
              <div className="pt-1">
                <a
                  href={site.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-navy-800"
                >
                  {t.float.zalo} ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Thanh đáy nổi dạng capsule: Bản quyền + 5 ngôn ngữ + Lên đầu trang */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-5 py-3.5 text-xs text-slate-500 shadow-[0_8px_24px_rgba(11,37,69,.05)] ring-1 ring-navy-900/6 sm:px-6">
          <div className="font-medium">© {new Date().getFullYear()} {f.rights}</div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-full bg-sand p-1">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={`/${l}`}
                  className={`rounded-full px-2.5 py-1 font-bold transition ${
                    l === locale
                      ? "bg-navy-900 text-white shadow-xs"
                      : "text-slate-600 hover:bg-white hover:text-navy-900"
                  }`}
                >
                  {localeMeta[l].short}
                </Link>
              ))}
            </div>

            <a
              href="#top"
              aria-label={f.backToTop}
              title={f.backToTop}
              className="grid h-8 w-8 place-items-center rounded-full bg-navy-900 text-white transition hover:bg-amber-brand hover:text-navy-950"
            >
              ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
