"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { contact } from "@/lib/site-config";

/** The logo rocket, big. Same drawing as the header logo. */
function Rocket() {
  return (
    <svg viewBox="0 0 64 72" className="h-full w-full overflow-visible" aria-hidden>
      <motion.g
        style={{ transformBox: "view-box", transformOrigin: "32px 44px" }}
        animate={{ scaleY: [1, 1.8, 1.2, 0.9, 1], scaleX: [1, 1.2, 1, 1.05, 1] }}
        transition={{ duration: 1.6, times: [0, 0.3, 0.6, 0.8, 1] }}
      >
        <path d="M25 44 Q32 64 39 44 Z" fill="#ff5a36" stroke="#121212" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M29 44 Q32 54 35 44 Z" fill="#ffd23f" />
      </motion.g>
      <path d="M22 32 L13 45 Q12 47 14 47 L23 44 Z" fill="#4361ff" stroke="#121212" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M42 32 L51 45 Q52 47 50 47 L41 44 Z" fill="#4361ff" stroke="#121212" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 5 C43 13 46 28 42.5 44 Q32 47 21.5 44 C18 28 21 13 32 5 Z" fill="#ffd23f" stroke="#121212" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="32" cy="24" r="6" fill="#fff8ec" stroke="#121212" strokeWidth="2.5" />
      <circle cx="34" cy="22" r="1.6" fill="#121212" />
      <path d="M25 13 Q28 9 31 8" fill="none" stroke="#fff8ec" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Smoke puffs left behind along the flight path (x/y in px from the landing spot). */
const PUFFS = [
  { x: -150, y: 260, s: 54, d: 0.05 },
  { x: -110, y: 205, s: 46, d: 0.15 },
  { x: -70, y: 150, s: 40, d: 0.25 },
  { x: -38, y: 100, s: 34, d: 0.35 },
  { x: -14, y: 60, s: 28, d: 0.45 },
];

export function LaunchSuccess({ firstName }: { firstName: string }) {
  const reduce = useReducedMotion();
  const stampDelay = reduce ? 0 : 1.05;

  return (
    <div className="relative flex min-h-[460px] flex-col items-center justify-center overflow-hidden text-center">
      {/* flight path: smoke puffs */}
      {!reduce && (
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[60px] h-0 w-0">
          {PUFFS.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full border-[2.5px] border-ink bg-paper"
              style={{ width: p.s, height: p.s, left: p.x - p.s / 2 + 55, top: p.y - p.s / 2 + 60 }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.15, 1, 0.6], opacity: [0, 1, 1, 0] }}
              transition={{ delay: p.d, duration: 1.4, times: [0, 0.2, 0.6, 1] }}
            />
          ))}
        </div>
      )}

      {/* the rocket flies in from the bottom-left, lands, and does the "soft" squash */}
      <motion.div
        className="relative h-[130px] w-[110px]"
        initial={reduce ? false : { x: -170, y: 320, rotate: 38, scale: 0.7 }}
        animate={{ x: 0, y: 0, rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 13, mass: 0.9 }}
      >
        <motion.div
          className="h-full w-full"
          style={{ transformOrigin: "50% 90%" }}
          initial={false}
          animate={reduce ? {} : { scaleY: [1, 1, 0.8, 1.08, 1], scaleX: [1, 1, 1.18, 0.95, 1] }}
          transition={{ delay: 0.75, duration: 0.6, times: [0, 0.1, 0.4, 0.7, 1] }}
        >
          <Rocket />
        </motion.div>
      </motion.div>

      {/* the stamp slams in once the rocket lands */}
      <motion.div
        className="relative mt-f3 -rotate-6 rounded-2xl border-[3px] border-tang bg-paper px-6 py-2 font-display text-[2.6rem] font-extrabold uppercase leading-none tracking-[-0.03em] text-tang shadow-[5px_5px_0_0_var(--color-ink)]"
        initial={{ scale: reduce ? 1 : 2.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: stampDelay, type: "spring", stiffness: 520, damping: 22 }}
      >
        you got in!
      </motion.div>

      <motion.div
        initial={{ y: 13, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: stampDelay + 0.25, duration: 0.5 }}
      >
        <h3 className="mt-f4 font-display text-phi-2 font-extrabold leading-none tracking-[-0.04em]">
          you&apos;re in{firstName ? `, ${firstName.toLowerCase()}` : ""}.
        </h3>
        <p className="mt-f3 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mint px-4 py-1.5 font-mono text-xs uppercase tracking-[0.1em]">
          <Check className="h-4 w-4" strokeWidth={3} /> status: accepted · {contact.founder.name} will message you
        </p>
        <p className="mx-auto mt-f3 max-w-[28rem] text-lg text-ink/75">
          until then: watch lesson 0 and start thinking of something weird.
        </p>
        <a href="#lesson-0" className="mt-f3 inline-block font-mono text-sm underline underline-offset-4">
          ↑ back to lesson 0
        </a>
      </motion.div>
    </div>
  );
}
