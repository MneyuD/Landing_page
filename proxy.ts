import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, locales, type Locale } from "./lib/site";

const LOCALE_COOKIE = "NEXT_LOCALE";

function detectLocale(req: NextRequest): Locale {
  const saved = req.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && isLocale(saved)) return saved;

  const header = req.headers.get("accept-language");
  if (header) {
    const candidates = header
      .split(",")
      .map((part) => {
        const [tag, qPart] = part.trim().split(";q=");
        return { lang: tag.toLowerCase().split("-")[0], q: qPart ? Number(qPart) : 1 };
      })
      .sort((a, b) => b.q - a.q);

    for (const c of candidates) {
      if (isLocale(c.lang)) return c.lang;
    }
  }
  return defaultLocale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Bỏ qua tài nguyên tĩnh, API và file có đuôi mở rộng
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return;
  }

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const locale = detectLocale(req);
  const url = req.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|images|.*\\..*).*)"],
};
