import type { Application } from "./application";

const esc = (s: unknown) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

/**
 * Emails the organiser about a new application, through Resend (resend.com).
 * Needs RESEND_API_KEY and NOTIFY_EMAIL in the environment. If either is
 * missing, this does nothing — the sign-up is still saved in Supabase.
 */
export async function notifyNewApplication(a: Application) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL;
  if (!key || !to) return { sent: false as const, reason: "not configured" };

  const rows: [string, unknown][] = [
    ["name", a.name],
    ["grade", a.grade],
    ["age", a.age],
    ["reach them on", `${a.contact_method}: ${a.contact_handle}`],
    ["device at home", a.laptop],
    ["uses ai for", a.ai_experience],
    ["weird idea", a.idea || "-"],
    ["notes", a.notes || "-"],
  ];

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:520px;color:#121212">
      <h2 style="margin:0 0 4px">🚀 ${esc(a.name)} just applied</h2>
      <p style="margin:0 0 16px;color:#6b6458">soft launch workshop · new sign-up</p>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 12px;border:2px solid #121212;background:#ffd23f;font-weight:700;white-space:nowrap">${esc(k)}</td><td style="padding:8px 12px;border:2px solid #121212">${esc(v)}</td></tr>`,
          )
          .join("")}
      </table>
    </div>`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.NOTIFY_FROM ?? "soft launch <onboarding@resend.dev>",
      to: [to],
      subject: `${a.name} (${a.grade}, age ${a.age}) just applied`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("notify email failed", res.status, await res.text().catch(() => ""));
    return { sent: false as const, reason: `resend ${res.status}` };
  }
  return { sent: true as const };
}
