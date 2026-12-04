"use client";

import { AtSign, Mail } from "lucide-react";
import { Sticker } from "./chunky-button";
import { useSound } from "./sound";
import { contact } from "@/lib/site-config";

/** Simple camera glyph for instagram links (lucide no longer ships brand icons). */
function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Row({ href, icon, label, value }: { href: string; icon: React.ReactNode; label: string; value: string }) {
  const { play } = useSound();
  return (
    <li>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        onClick={() => play("click")}
        className="press flex items-center gap-f2 rounded-2xl border-[2.5px] border-ink bg-paper px-4 py-3 shadow-[3px_3px_0_0_var(--color-ink)]"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun">{icon}</span>
        <span className="min-w-0">
          <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-fog">{label}</span>
          <span className="block font-display text-lg font-bold leading-tight tracking-tight [overflow-wrap:anywhere]">{value}</span>
        </span>
      </a>
    </li>
  );
}

export function About() {
  const { workshop, founder } = contact;
  return (
    <section id="about" className="scroll-mt-24 border-t-[2.5px] border-ink bg-mint/15 py-f7">
      <div className="mx-auto grid max-w-[1100px] gap-f5 px-5 md:grid-cols-[1fr_1.618fr]">
        <div>
          <Sticker tone="mint">about</Sticker>
          <h2 className="mt-f3 font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            say hi.
          </h2>
          <p className="mt-f3 max-w-[26rem] text-lg leading-relaxed text-ink/75">
            soft launch is a student-run ai workshop, started by {founder.name}. questions, ideas, or just want to show
            what you built? message us.
          </p>
        </div>

        <div className="grid gap-f4">
          <div>
            <p className="mb-f2 font-display text-xl font-bold tracking-tight">soft launch</p>
            <ul className="space-y-f2">
              <Row href={`mailto:${workshop.email}`} icon={<Mail className="h-5 w-5" />} label="workshop email" value={workshop.email} />
              <Row
                href={`https://instagram.com/${workshop.instagram}`}
                icon={<InstagramGlyph className="h-5 w-5" />}
                label="workshop instagram"
                value={`@${workshop.instagram}`}
              />
            </ul>
          </div>
          <div>
            <p className="mb-f2 font-display text-xl font-bold tracking-tight">founder: {founder.name}</p>
            <ul className="space-y-f2">
              <Row
                href={`https://instagram.com/${founder.instagram}`}
                icon={<AtSign className="h-5 w-5" />}
                label="instagram"
                value={`@${founder.instagram}`}
              />
              <Row href={`mailto:${founder.email}`} icon={<Mail className="h-5 w-5" />} label="email" value={founder.email} />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
