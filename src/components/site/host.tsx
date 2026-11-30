"use client";

import { motion } from "motion/react";
import { Tilt } from "@/components/ui/tilt";
import { LetterCascade } from "@/components/ui/letter-cascade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Logo } from "./logo";
import { Sticker } from "./chunky-button";
import { siteConfig } from "@/lib/site-config";

const stats = [
  { value: 0, suffix: "", label: "coding experience needed" },
  { value: 1, suffix: "", label: "weird thing you'll ship" },
  { value: 4, suffix: "", label: "steps from idea to live link" },
  { value: 100, suffix: "%", label: "of this site built with ai" },
];

export function Host() {
  return (
    <section className="py-f7">
      <div className="mx-auto grid max-w-[1100px] items-center gap-f5 px-5 md:grid-cols-[1fr_1.618fr]">
        <Tilt rotationFactor={10} className="mx-auto w-full max-w-[340px]">
          <div className="chunky relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-bubble [box-shadow:var(--shadow-hard-lg)]">
            <div aria-hidden className="absolute inset-0 bg-[url('/bg/dots.svg')] opacity-70" />
            <div className="absolute inset-0 grid place-items-center">
              <Logo size="lg" intro={false} className="flex-col gap-3" />
            </div>
            <span className="absolute bottom-4 left-4 rotate-[-4deg]">
              <Sticker tone="paper">your photo goes here</Sticker>
            </span>
          </div>
        </Tilt>

        <div>
          <Sticker tone="mint">who&apos;s running this</Sticker>
          <h2 className="mt-f3 font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            <span className="flex flex-wrap gap-x-[0.25em]">
              {siteConfig.host.intro.split(" ").map((word, i) => (
                <LetterCascade key={i} text={word} className="cursor-default py-[0.06em]" />
              ))}
            </span>
          </h2>
          <div className="mt-f4 space-y-f3 text-lg leading-relaxed text-ink/80">
            {siteConfig.host.story.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 13 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-f6 grid max-w-[1100px] grid-cols-2 gap-f3 px-5 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ y: 21, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 260, damping: 22 }}
            className="chunky @container rounded-[1.6rem] bg-paper p-f3"
          >
            <p className="font-display text-[min(4.236rem,32cqi)] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap">
              {s.value === 0 ? "0" : <NumberTicker value={s.value} className="text-ink" />}
              {s.suffix}
            </p>
            <p className="mt-f2 font-mono text-xs uppercase leading-snug tracking-[0.1em] text-fog">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
