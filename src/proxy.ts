import { type NextRequest, NextResponse } from "next/server";
import { LOCALE_HEADER } from "@/i18n/config";

// English is the default language and has no prefix: /, /pricing and the like are served from /en inside the
// app, and /en/... redirects to the bare path so each page has one address. /ru and /kk are
// served as they are; they only get a header with the language, because the 404 page is given no route params.
// Nothing guesses the reader's language: everyone lands on English and picks another in the header.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname } = url;
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  const prefix = pathname.match(/^\/(ru|kk)(?=\/|$)/)?.[1];
  if (prefix) {
    const headers = new Headers(request.headers);
    headers.set(LOCALE_HEADER, prefix);
    return NextResponse.next({ request: { headers } });
  }
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/", "/pricing", "/updates", "/download", "/use-cases", "/product/:path*", "/agents/:path*", "/en", "/en/:path*", "/ru/:path*", "/kk/:path*"],
};
