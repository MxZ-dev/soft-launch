import { cookies } from "next/headers";
import { ACCESS_COOKIE, accessToken, sitePassword } from "@/lib/access";

export async function POST(request: Request) {
  const password = sitePassword();
  if (!password) return Response.json({ ok: true });

  const body = (await request.json().catch(() => ({}))) as { password?: unknown };
  // small delay so guessing passwords is slow
  await new Promise((r) => setTimeout(r, 600));

  if (typeof body.password !== "string" || body.password !== password) {
    return Response.json({ error: "nope, that's not it." }, { status: 401 });
  }

  const jar = await cookies();
  jar.set(ACCESS_COOKIE, await accessToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return Response.json({ ok: true });
}
