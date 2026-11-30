"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";
import { ChunkyButton, Sticker } from "./chunky-button";
import { useSound } from "./sound";
import { aiExperience, contactMethods, grades, laptopOptions, type FieldErrors } from "@/lib/application";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border-[2.5px] border-ink bg-paper px-4 py-3 text-base shadow-[3px_3px_0_0_var(--color-ink)] outline-none transition-[box-shadow,transform] placeholder:text-ink/35 focus:-translate-x-[1px] focus:-translate-y-[1px] focus:shadow-[5px_5px_0_0_var(--color-sky)] aria-[invalid=true]:border-tang";

function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between gap-2 font-display font-bold tracking-tight">
        {label}
        {hint && <span className="font-mono text-[11px] font-normal text-fog">{hint}</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 font-mono text-xs text-tang"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Chips({
  name,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  const { play } = useSound();
  return (
    <div role="radiogroup" aria-invalid={Boolean(error)} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value === o;
        return (
          <label
            key={o}
            className={cn(
              "press cursor-pointer rounded-full border-[2.5px] border-ink px-4 py-2 text-sm font-semibold shadow-[2px_2px_0_0_var(--color-ink)] has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-sky",
              active ? "bg-ink text-paper" : "bg-paper",
            )}
          >
            <input
              type="radio"
              name={name}
              value={o}
              checked={active}
              onChange={() => {
                play("tick");
                onChange(o);
              }}
              className="sr-only"
            />
            {o}
          </label>
        );
      })}
    </div>
  );
}

type Status = "idle" | "sending" | "done" | "error";

export function Apply() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [laptop, setLaptop] = useState("");
  const [experience, setExperience] = useState("");
  const [firstName, setFirstName] = useState("");
  const confetti = useRef<ConfettiRef>(null);
  const { play } = useSound();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    payload.laptop = laptop;
    payload.ai_experience = experience;

    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string; fields?: FieldErrors };
      if (!res.ok || !json.ok) {
        setErrors(json.fields ?? {});
        setMessage(json.error ?? "something went wrong.");
        setStatus("error");
        play("pop");
        return;
      }
      setFirstName(String(payload.name ?? "").split(" ")[0]);
      setStatus("done");
      play("success");
      void confetti.current?.fire({
        particleCount: 160,
        spread: 100,
        origin: { y: 0.55 },
        colors: ["#ffd23f", "#ff5a36", "#4361ff", "#2ec4a0", "#ff9ecf"],
      });
    } catch {
      setMessage("couldn't reach the server. check your internet and try again.");
      setStatus("error");
    }
  }

  return (
    <section id="apply" className="relative scroll-mt-24 overflow-hidden py-f7">
      <Confetti ref={confetti} manualstart className="pointer-events-none absolute inset-0 z-20 h-full w-full" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[url('/bg/dots.svg')]" />
      <div className="mx-auto grid max-w-[1100px] gap-f5 px-5 md:grid-cols-[1fr_1.618fr]">
        <div className="md:sticky md:top-32 md:self-start">
          <Sticker tone="sun">apply · takes 1 minute</Sticker>
          <h2 className="mt-f3 font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            want in? <span className="text-tang">apply.</span>
          </h2>
          <p className="mt-f3 max-w-[26rem] text-lg leading-relaxed text-ink/75">
            spots are limited so i can actually help everyone. fill this in and i&apos;ll message you personally to talk
            through how the sessions will go.
          </p>
          <ul className="mt-f4 space-y-2 font-mono text-sm text-ink/70">
            <li>✦ no coding experience needed</li>
            <li>✦ no &ldquo;right&rdquo; answers on this form</li>
            <li>✦ only i see what you send</li>
          </ul>
        </div>

        <div className="chunky relative rounded-[1.6rem] bg-paper p-f4 [box-shadow:var(--shadow-hard-lg)] md:p-f5">
          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="done"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <motion.span
                  initial={{ rotate: -20, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.1 }}
                  className="chunky grid h-24 w-24 place-items-center rounded-full bg-sun font-display text-5xl"
                  aria-hidden
                >
                  ✓
                </motion.span>
                <h3 className="mt-f4 font-display text-phi-2 font-extrabold leading-none tracking-[-0.04em]">
                  you&apos;re in{firstName ? `, ${firstName.toLowerCase()}` : ""}.
                </h3>
                <p className="mt-f3 max-w-[28rem] text-lg text-ink/75">
                  i&apos;ll message you soon. until then: watch lesson 0 and start thinking of something weird.
                </p>
                <a href="#lesson-0" className="mt-f4 font-mono text-sm underline underline-offset-4">
                  ↑ back to lesson 0
                </a>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                exit={{ scale: 0.95, opacity: 0 }}
                onSubmit={onSubmit}
                noValidate
                className="grid gap-f4 md:grid-cols-2"
              >
                {/* honeypot */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

                <Field label="your name" htmlFor="name" error={errors.name} className="md:col-span-2">
                  <input id="name" name="name" autoComplete="name" placeholder="first and last" className={inputClass} aria-invalid={Boolean(errors.name)} required />
                </Field>

                <Field label="grade" htmlFor="grade" error={errors.grade}>
                  <select id="grade" name="grade" defaultValue="" className={cn(inputClass, "appearance-none")} aria-invalid={Boolean(errors.grade)} required>
                    <option value="" disabled>
                      pick one
                    </option>
                    {grades.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                </Field>

                <Field label="age" htmlFor="age" error={errors.age}>
                  <input id="age" name="age" type="number" inputMode="numeric" min={8} max={25} placeholder="e.g. 15" className={inputClass} aria-invalid={Boolean(errors.age)} required />
                </Field>

                <Field label="best way to reach you" htmlFor="contact_method" error={errors.contact_method}>
                  <select id="contact_method" name="contact_method" defaultValue="" className={cn(inputClass, "appearance-none")} aria-invalid={Boolean(errors.contact_method)} required>
                    <option value="" disabled>
                      pick one
                    </option>
                    {contactMethods.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </Field>

                <Field label="your number / @ / email" htmlFor="contact_handle" error={errors.contact_handle}>
                  <input id="contact_handle" name="contact_handle" placeholder="where i should message you" className={inputClass} aria-invalid={Boolean(errors.contact_handle)} required />
                </Field>

                <Field label="do you have a laptop?" error={errors.laptop} className="md:col-span-2">
                  <Chips name="laptop" options={laptopOptions} value={laptop} onChange={setLaptop} error={errors.laptop} />
                </Field>

                <Field label="how do you use ai right now?" error={errors.ai_experience} className="md:col-span-2">
                  <Chips name="ai_experience" options={aiExperience} value={experience} onChange={setExperience} error={errors.ai_experience} />
                </Field>

                <Field label="something weird you'd want to build" hint="optional" htmlFor="idea" className="md:col-span-2">
                  <input id="idea" name="idea" placeholder="a website that rates sandwiches…" className={inputClass} />
                </Field>

                <Field label="anything i should know?" hint="optional" htmlFor="notes" className="md:col-span-2">
                  <textarea id="notes" name="notes" rows={3} placeholder="questions, times that don't work for you, anything" className={cn(inputClass, "resize-y")} />
                </Field>

                <div className="flex flex-wrap items-center gap-f3 md:col-span-2">
                  <ChunkyButton type="submit" tone="ink" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" /> sending…
                      </>
                    ) : (
                      <>
                        join the workshop <ArrowRight className="h-5 w-5" />
                      </>
                    )}
                  </ChunkyButton>
                  <AnimatePresence>
                    {status === "error" && (
                      <motion.p
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="font-mono text-sm text-tang"
                        role="alert"
                      >
                        {message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
