"use client";
import { useEffect } from "react";
import type { Locale } from "@/lib/site";

export const LOCALE_COOKIE = "NEXT_LOCALE";

export function persistLocale(locale: Locale) {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
}

/** Đồng bộ thuộc tính lang trên <html> và lưu ngôn ngữ đang dùng vào cookie */
export default function LocaleSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    persistLocale(locale);
  }, [locale]);
  return null;
}
