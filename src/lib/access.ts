/**
 * Private-preview lock.
 * Set SITE_PASSWORD (in .env.local or Vercel's environment variables) to lock
 * the site. Delete it to make the site public. Nothing else to change.
 */
export const ACCESS_COOKIE = "sl_access";

/** The cookie stores a hash of the password, never the password itself. */
export async function accessToken(password: string) {
  const data = new TextEncoder().encode(`soft-launch:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function sitePassword() {
  const pw = process.env.SITE_PASSWORD;
  return pw && pw.length > 0 ? pw : null;
}
