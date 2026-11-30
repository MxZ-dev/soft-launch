import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessToken, sitePassword } from "@/lib/access";

/** While SITE_PASSWORD is set, everyone without the right cookie sees the lock screen. */
export async function proxy(request: NextRequest) {
  const password = sitePassword();
  if (!password) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname === "/locked" || pathname === "/api/unlock") return NextResponse.next();

  const cookie = request.cookies.get(ACCESS_COOKIE)?.value;
  if (cookie && cookie === (await accessToken(password))) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return Response.json({ error: "this site is still private." }, { status: 401 });
  }
  return NextResponse.rewrite(new URL("/locked", request.url));
}

export const config = {
  // skip Next's own files, the public sounds/backgrounds/icon, and the Google
  // Search Console verification file (Google must reach it even while locked)
  matcher: ["/((?!_next/static|_next/image|sounds/|bg/|icon.svg|favicon.ico|google3fcd05a4fd11a512.html).*)"],
};
