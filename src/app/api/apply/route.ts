import { createClient } from "@supabase/supabase-js";
import { validateApplication } from "@/lib/application";

/**
 * Saves a workshop application to Supabase.
 * The database table only allows inserts (see supabase/migrations), so the public
 * key used here can add sign-ups but can never read them back.
 * A database webhook then emails the new sign-up to the organiser.
 */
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

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    return Response.json(
      { error: "sign-ups aren't switched on yet. tell the organiser!" },
      { status: 503 },
    );
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("applications").insert(result.data);

  if (error) {
    console.error("apply insert failed", error.message);
    return Response.json({ error: "couldn't save that. try again in a minute?" }, { status: 500 });
  }

  return Response.json({ ok: true });
}
