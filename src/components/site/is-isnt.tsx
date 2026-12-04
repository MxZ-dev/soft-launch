"use client";

import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { MarkerText, Mark } from "@/components/kokonutui/marker-text";
import { Tilt } from "@/components/ui/tilt";
import { Sticker } from "./chunky-button";

const isnt = ["a homework hack", "a coding class", "a lecture about theory", "only for tech kids"];
const is = [
  "building something weird that you actually care about",
  "putting it on the internet with a real link",
  "learning to market it so real people use it",
  "using ai for writing, design, music and research, not just code",
];

const pop = {
  hidden: { y: 21, opacity: 0 },
  show: (i: number) => ({ y: 0, opacity: 1, transition: { delay: i * 0.07, type: "spring" as const, stiffness: 260, damping: 20 } }),
};

export function IsIsnt() {
  return (
    <section className="relative border-y-[2.5px] border-ink bg-sun py-f7">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[url('/bg/dots.svg')] opacity-60" />
      <div className="relative mx-auto max-w-[1100px] px-5">
        <Sticker tone="paper">so what is this, exactly?</Sticker>
        <MarkerText as="h2" className="mt-f3 max-w-[20ch] font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          ai can do <Mark type="circle" color="#ff5a36">way more</Mark> than finish your worksheet.
        </MarkerText>

        <div className="mt-f5 grid gap-f4 md:grid-cols-[1fr_1.618fr]">
          <Tilt rotationFactor={6} className="h-full">
            <div className="chunky h-full rounded-[1.6rem] bg-paper p-f4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-fog">this is not</p>
              <ul className="mt-f3 space-y-f2">
                {isnt.map((t, i) => (
                  <motion.li
                    key={t}
                    custom={i}
                    variants={pop}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    className="flex items-center gap-3 font-display text-xl font-semibold text-ink/55 line-through decoration-tang decoration-[3px]"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-tang text-ink no-underline">
                      <X className="h-4 w-4" strokeWidth={3} />
                    </span>
                    {t}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Tilt>

          <Tilt rotationFactor={4} className="h-full">
            <div className="chunky h-full rounded-[1.6rem] bg-ink p-f4 text-paper [box-shadow:var(--shadow-hard-lg)]">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-sun">this is</p>
              <ul className="mt-f3 space-y-f3">
                {is.map((t, i) => (
                  <motion.li
                    key={t}
                    custom={i + 2}
                    variants={pop}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    className="flex items-start gap-3 font-display text-xl font-semibold leading-snug md:text-2xl"
                  >
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-paper bg-mint text-ink">
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    {t}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
}
