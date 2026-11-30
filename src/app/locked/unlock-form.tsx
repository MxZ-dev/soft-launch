"use client";

import { useState, type FormEvent } from "react";
import { motion, useAnimation } from "motion/react";
import { Loader2, LockKeyhole } from "lucide-react";
import { ChunkyButton } from "@/components/site/chunky-button";
import { useSound } from "@/components/site/sound";

export function UnlockForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const shake = useAnimation();
  const { play } = useSound();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    setBusy(true);
    setError("");
    const res = await fetch("/api/unlock", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);
    setBusy(false);

    if (res?.ok) {
      play("success");
      // full reload (not a client-side route change) so the server re-checks the new cookie
      window.location.reload();
      return;
    }
    play("pop");
    setError(res ? "nope, that's not it." : "couldn't connect. try again?");
    void shake.start({ x: [0, -10, 10, -7, 7, 0], transition: { duration: 0.4 } });
  }

  return (
    <motion.form animate={shake} onSubmit={onSubmit} className="mt-f4 flex flex-col gap-f2">
      <label htmlFor="password" className="sr-only">
        password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        autoFocus
        placeholder="password"
        aria-invalid={Boolean(error)}
        className="w-full rounded-xl border-[2.5px] border-ink bg-paper px-4 py-3 text-center text-base shadow-[3px_3px_0_0_var(--color-ink)] outline-none placeholder:text-ink/35 focus:shadow-[5px_5px_0_0_var(--color-sky)] aria-[invalid=true]:border-tang"
      />
      <ChunkyButton type="submit" tone="ink" size="lg" disabled={busy}>
        {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <LockKeyhole className="h-5 w-5" />} let me in
      </ChunkyButton>
      <p role="alert" className="h-5 font-mono text-sm text-tang">
        {error}
      </p>
    </motion.form>
  );
}
