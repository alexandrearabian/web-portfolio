import { NextResponse, type NextRequest } from "next/server";
import { isLanguage } from "~/lib/language";

// The site lives at "/" in both languages. Each one is a static page (/en,
// /es); this picks which to serve: a saved choice, else the browser's
// preference. Deciding here, not while rendering, is what lets the pages
// come ready-made from the CDN.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (isLanguage(url.pathname.split("/")[1])) return NextResponse.next();

  const saved = request.cookies.get("lang")?.value;
  const accept = request.headers.get("accept-language") ?? "";
  const browser = accept.trim().toLowerCase().startsWith("es") ? "es" : "en";
  const language = isLanguage(saved) ? saved : browser;
  url.pathname = `/${language}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

// Pages only: not files, Next's and Vercel's own paths, or the generated
// icon.
export const config = {
  matcher: ["/((?!_next/|_vercel/|apple-icon|.*\\.).*)"],
};
