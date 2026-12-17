import { type NextRequest, NextResponse } from "next/server";

// English is the default language and has no prefix: /, /pricing and the like are served from /en inside the
// app, and /en/... redirects to the bare path so each page has one address. /ru and /kk need nothing here.
// Nothing guesses the reader's language: everyone lands on English and picks another in the header.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname } = url;
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/", "/pricing", "/updates", "/download", "/use-cases", "/product/:path*", "/agents/:path*", "/en", "/en/:path*"],
};
