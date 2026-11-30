// Emails the organiser every time someone applies.
// Triggered by a Supabase Database Webhook on INSERT into public.applications.
//
// Secrets to set (Supabase dashboard → Edge Functions → Secrets):
//   RESEND_API_KEY   – from resend.com (free tier)
//   NOTIFY_EMAIL     – where the "someone joined" emails go (your Gmail)
//   WEBHOOK_SECRET   – any long random string; also put it in the webhook's
//                      "x-webhook-secret" header so strangers can't trigger this

type Application = {
  name: string;
  grade: string;
  age: number;
  contact_method: string;
  contact_handle: string;
  laptop: string;
  ai_experience: string;
  idea: string;
  notes: string;
  created_at: string;
};

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

Deno.serve(async (req) => {
  if (req.headers.get("x-webhook-secret") !== Deno.env.get("WEBHOOK_SECRET")) {
    return new Response("unauthorized", { status: 401 });
  }

  const payload = await req.json();
  const a = payload.record as Application | undefined;
  if (!a) return new Response("no record", { status: 400 });

  const rows: [string, unknown][] = [
    ["name", a.name],
    ["grade", a.grade],
    ["age", a.age],
    ["reach them on", `${a.contact_method}: ${a.contact_handle}`],
    ["laptop", a.laptop],
    ["uses ai for", a.ai_experience],
    ["weird idea", a.idea || "—"],
    ["notes", a.notes || "—"],
  ];

  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:520px">
      <h2 style="margin:0 0 12px">🚀 ${esc(a.name)} just applied to soft launch</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 10px;border:2px solid #121212;background:#ffd23f;font-weight:700">${esc(k)}</td><td style="padding:6px 10px;border:2px solid #121212">${esc(v)}</td></tr>`,
          )
          .join("")}
      </table>
    </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "soft launch <onboarding@resend.dev>",
      to: [Deno.env.get("NOTIFY_EMAIL")],
      subject: `${a.name} (${a.grade}, ${a.age}) just applied`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("resend failed", res.status, await res.text());
    return new Response("email failed", { status: 502 });
  }
  return new Response("ok");
});
