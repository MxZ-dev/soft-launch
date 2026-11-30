import { createClient } from "@supabase/supabase-js";
import { validateApplication } from "@/lib/application";
import { notifyNewApplication } from "@/lib/notify";

/**
 * Public Supabase project details. The publishable key is designed to be public:
 * the `applications` table only lets it INSERT, never read (see supabase/migrations).
 * Environment variables override these if you ever move to another project.
 */
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://mjbangtrlfeglftdcurd.supabase.co";
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_10NEH_rg16kpjADwxOSlQw_T4RV238_";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "that didn't look like a form." }, { status: 400 });
  }

  // honeypot: real people never see or fill this field
  if (typeof body.website === "string" && body.website.length > 0) {
    return Response.json({ ok: true });
  }

  const result = validateApplication(body);
  if (!result.ok) {
    return Response.json({ error: "a few fields need fixing.", fields: result.errors }, { status: 422 });
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  // no .select(): the public key is not allowed to read rows back
  const { error } = await supabase.from("applications").insert(result.data);

  if (error) {
    console.error("apply insert failed", error.message);
    return Response.json({ error: "couldn't save that. try again in a minute?" }, { status: 500 });
  }

  // The sign-up is saved either way; the email is a bonus.
  try {
    await notifyNewApplication(result.data);
  } catch (e) {
    console.error("notify email crashed", e);
  }

  return Response.json({ ok: true });
}
