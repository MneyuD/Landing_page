"use client";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/dict";

export default function QuoteForm({ t }: { t: Dict["quote"] }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [service, setService] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setState("ok");
      setService("");
      (e.target as HTMLFormElement).reset();
    } catch {
      setState("err");
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const n = t.services.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIdx(Math.max(0, t.services.indexOf(service)));
      } else {
        setActiveIdx((i) => (i + 1) % n);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIdx(Math.max(0, t.services.indexOf(service)));
      } else {
        setActiveIdx((i) => (i - 1 + n) % n);
      }
    } else if (e.key === "Enter" && open && activeIdx >= 0) {
      e.preventDefault();
      setService(t.services[activeIdx]);
      setOpen(false);
    }
  };

  const input =
    "w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3.5 text-[15px] outline-none transition focus:border-amber-brand focus:bg-white focus:ring-2 focus:ring-amber-brand/25";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input name="name" required placeholder={`${t.fields.name} *`} className={input} />
      <input name="company" placeholder={t.fields.company} className={input} />
      <input name="phone" required type="tel" placeholder={`${t.fields.phone} *`} className={input} />
      <input name="email" type="email" placeholder={t.fields.email} className={input} />

      {/* Custom Dropdown: Dịch vụ quan tâm */}
      <div
        ref={dropRef}
        className="relative sm:col-span-2"
      >
        <input type="hidden" name="service" value={service} />
        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            setActiveIdx(t.services.indexOf(service));
          }}
          onKeyDown={handleKeyDown}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-[15px] outline-none transition ${
            open
              ? "border-amber-brand bg-white ring-2 ring-amber-brand/25"
              : "border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white"
          }`}
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span
              className={`h-2 w-2 shrink-0 rounded-full transition ${
                service ? "bg-amber-brand" : "bg-slate-300"
              }`}
            />
            <span className={`truncate ${service ? "font-medium text-ink" : "text-slate-400"}`}>
              {service || t.fields.service}
            </span>
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`shrink-0 text-slate-400 transition-transform duration-200 ${open ? "rotate-180 text-amber-dark" : ""}`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {open && (
          <ul
            role="listbox"
            aria-label={t.fields.service}
            className="absolute left-0 right-0 z-30 mt-2 max-h-68 overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-[0_22px_54px_rgba(11,37,69,.16)] animate-[lb-fade_.16s_ease]"
          >
            {t.services.map((item, idx) => {
              const selected = item === service;
              const focused = idx === activeIdx;
              return (
                <li key={item} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      setService(item);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-[14.5px] transition ${
                      selected
                        ? "bg-amber-brand/15 font-semibold text-navy-900"
                        : focused
                          ? "bg-sand font-medium text-navy-900"
                          : "font-medium text-slate-600 hover:bg-sand hover:text-navy-900"
                    }`}
                  >
                    <span className="truncate">{item}</span>
                    {selected && (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0 text-amber-dark"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <textarea name="message" rows={4} placeholder={t.fields.message} className={`${input} sm:col-span-2`} />
      {/* bẫy chống spam: bot thường điền trường ẩn này */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button disabled={state === "sending"} className="shine rounded-full bg-amber-brand px-8 py-3.5 font-bold text-navy-950 transition hover:bg-amber-dark disabled:opacity-60">
          {state === "sending" ? t.sending : t.submit} →
        </button>
        {state === "ok" && <span className="text-sm font-semibold text-emerald-700">✓ {t.ok}</span>}
        {state === "err" && <span className="text-sm font-semibold text-red-600">{t.err}</span>}
      </div>
    </form>
  );
}
