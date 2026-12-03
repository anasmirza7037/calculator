import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  COUNTRY_LOCALE,
  DEFAULT_LOCALE,
  detectFromAcceptLanguage,
  isLocale,
  PENDING_LOCALES,
} from "@/i18n/locales";

const LOCALE_COOKIE = "calc_locale";

function detectLocale(request: NextRequest): string {
  // 1. An explicit choice by the visitor wins.
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (cookie && isLocale(cookie)) return cookie;

  // 2. Country based detection (Vercel, Cloudflare and similar).
  const country =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    request.headers.get("x-country-code");
  if (country) {
    const mapped = COUNTRY_LOCALE[country.toUpperCase()];
    if (mapped) return mapped;
  }

  // 3. The browser's language preference.
  const fromHeader = detectFromAcceptLanguage(
    request.headers.get("accept-language")
  );
  if (fromHeader) return fromHeader;

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip API routes, Next.js internals and files with an extension.
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0] ?? "";

  // The URL already carries a locale prefix.
  if (isLocale(first)) {
    const response = NextResponse.next();
    response.cookies.set(LOCALE_COOKIE, first, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  // A locale that exists but is not translated yet: fall back to English
  // instead of keeping the foreign prefix in the URL.
  const pending = PENDING_LOCALES.find((l) => l.code === first);
  if (pending) {
    const url = request.nextUrl.clone();
    const rest = segments.slice(1).join("/");
    url.pathname = rest ? `/${DEFAULT_LOCALE}/${rest}` : `/${DEFAULT_LOCALE}`;
    return NextResponse.redirect(url, 308);
  }

  // Send the visitor to the best matching language version of the page.
  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ["/:path*"],
};
