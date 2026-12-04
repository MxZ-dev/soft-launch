"use client";

import { motion } from "motion/react";
import { Play } from "lucide-react";
import { Tilt } from "@/components/ui/tilt";
import { Sticker } from "./chunky-button";
import { useSound } from "./sound";
import { resources } from "@/lib/site-config";

const tones = ["bg-sun", "bg-bubble", "bg-mint"];

export function Resources() {
  const { play } = useSound();
  return (
    <section id="resources" className="scroll-mt-24 border-t-[2.5px] border-ink py-f7">
      <div className="mx-auto max-w-[1100px] px-5">
        <Sticker tone="sky">extra resources</Sticker>
        <h2 className="mt-f3 max-w-[20ch] font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          want more? watch these.
        </h2>
        <p className="mt-f3 max-w-[36rem] text-lg leading-relaxed text-ink/75">
          long streams from people who build things with ai. put one on while you work on your idea this week.
        </p>

        <div className="mt-f5 grid gap-f4 md:grid-cols-3">
          {resources.map((r, i) => (
            <motion.div
              key={r.url}
              initial={{ y: 21, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 260, damping: 22 }}
            >
              <Tilt rotationFactor={6} className="h-full">
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => play("click")}
                  className={`press chunky group flex h-full flex-col overflow-hidden rounded-[1.6rem] ${tones[i % tones.length]}`}
                >
                  <span className="relative block aspect-video overflow-hidden border-b-[2.5px] border-ink bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.thumb} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                    <span className="absolute right-3 bottom-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-ink bg-paper shadow-[3px_3px_0_0_var(--color-ink)]">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-f3">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] opacity-70">{r.by} · youtube</span>
                    <span className="mt-1 font-display text-2xl font-bold leading-tight tracking-tight">{r.title}</span>
                    <span className="mt-f2 text-base leading-snug opacity-80">{r.why}</span>
                  </span>
                </a>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
