"use client";
import { useState } from "react";
import { clients, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

const dotColors = ["bg-[#f28a2e]", "bg-[#1a75bc]", "bg-[#e5232a]"];

/**
 * Khối Đối tác hợp tác riêng cho bản V2:
 * - Bộ lọc tương tác theo 3 nhóm ngành (Tất cả / Xây dựng & bê tông / Thép / Cảng & hạ tầng)
 * - Chế độ "Tất cả": 2 dải logo chạy ngược chiều mượt mà, tự dừng khi rê chuột
 * - Chế độ lọc theo nhóm: mở lưới thẻ đối tác sắc nét kèm tên doanh nghiệp
 */
export default function V2Partners({ t, locale }: { t: Dict; locale: Locale }) {
  const [group, setGroup] = useState<"all" | 0 | 1 | 2>("all");

  const labelOf = (c: (typeof clients)[number]) => (locale === "zh" && c.zh ? c.zh : c.name);
  const filtered = group === "all" ? clients : clients.filter((c) => c.group === group);
  const rows = [clients.filter((c) => c.group !== 1), clients.filter((c) => c.group === 1)];

  const renderLogoCard = (c: (typeof clients)[number], key: string, ariaHidden = false, compact = true) => (
    <div
      key={key}
      title={labelOf(c)}
      aria-hidden={ariaHidden}
      className={`group flex shrink-0 flex-col items-center justify-center rounded-2xl border border-navy-900/6 bg-[#faf9f6] px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-amber-brand/50 hover:bg-white hover:shadow-[0_16px_40px_rgba(11,37,69,.10)] ${
        compact ? "h-28 w-52" : "h-32 w-full"
      }`}
    >
      <div className="flex h-14 w-full items-center justify-center">
        {c.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/images/doi-tac/${c.logo}`}
            alt={labelOf(c)}
            loading="lazy"
            className="max-h-12 max-w-[136px] object-contain grayscale-[25%] transition duration-300 group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : (
          <span className="text-center text-sm font-extrabold leading-tight text-navy-900">
            {labelOf(c)}
          </span>
        )}
      </div>
      {c.logo && (
        <span className="mt-2 max-w-full truncate text-[11px] font-semibold text-slate-500 transition group-hover:text-navy-900">
          {labelOf(c)}
        </span>
      )}
    </div>
  );

  return (
    <section id="doi-tac-v2" className="scroll-mt-16 overflow-hidden bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow">{t.clients.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 md:text-4xl">
              {t.clients.title}
            </h2>
          </div>

          {/* Bộ lọc tương tác theo nhóm đối tác */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setGroup("all")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                group === "all"
                  ? "bg-navy-900 text-white shadow-sm"
                  : "bg-sand text-navy-800 hover:bg-amber-brand/20"
              }`}
            >
              {t.clients.all} ({clients.length})
            </button>

            {t.clients.groups.map((label, gi) => {
              const g = gi as 0 | 1 | 2;
              const count = clients.filter((c) => c.group === g).length;
              const active = group === g;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setGroup(g)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-navy-900 text-white shadow-sm"
                      : "bg-sand text-navy-800 hover:bg-amber-brand/20"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${dotColors[gi]}`} />
                  <span>{label}</span>
                  <span className={`text-[11px] ${active ? "text-white/70" : "text-slate-400"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {group === "all" ? (
        <div className="mt-12 space-y-5">
          {rows.map((row, ri) => (
            <div key={ri} className="marquee">
              <div
                className={`marquee-track gap-5 ${ri ? "reverse" : ""}`}
                style={{ ["--dur" as string]: `${row.length * 3.8}s` }}
              >
                {[...row, ...row].map((c, i) =>
                  renderLogoCard(c, `${ri}-${c.name}-${i}`, i >= row.length, true),
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-7xl px-6 animate-[lb-fade_.3s_ease]">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filtered.map((c) => renderLogoCard(c, c.name, false, false))}
          </div>
        </div>
      )}
    </section>
  );
}
