"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { Play } from "lucide-react";
import { Sticker } from "./chunky-button";
import { useSound } from "./sound";
import { siteConfig } from "@/lib/site-config";

const chapters = [
  { t: "00:00", label: "what ai actually is (and isn't)" },
  { t: "03:00", label: "vibecoding: building by describing" },
  { t: "07:00", label: "how i started building with ai" },
  { t: "11:00", label: "what to bring to the live session" },
];

export function LessonZero() {
  const root = useRef<HTMLElement>(null);
  const [poked, setPoked] = useState(0);
  const { play } = useSound();
  const hasVideo = siteConfig.loomId.length > 0;

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-screen]", {
        scale: 0.82,
        rotate: -3,
        ease: "none",
        scrollTrigger: { trigger: "[data-screen]", start: "top 95%", end: "top 35%", scrub: 0.6 },
      });
      gsap.from("[data-chapter]", {
        x: 34,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-chapters]", start: "top 80%" },
      });
    },
    { scope: root },
  );

  const pokeMessages = [
    "not yet! it's still being recorded.",
    "seriously, it's not out yet.",
    "ok you really want this. apply below and you'll be first to know.",
  ];

  return (
    <section id="lesson-0" ref={root} className="relative scroll-mt-24 py-f7">
      <div className="mx-auto max-w-[1100px] px-5">
        <Sticker tone="sky">lesson 0 · watch before the session</Sticker>
        <h2 className="mt-f3 max-w-[18ch] font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          start here. it&apos;s a short video, i promise.
        </h2>

        <div className="mt-f5 grid items-start gap-f4 md:grid-cols-[1.618fr_1fr]">
          <div data-screen className="chunky overflow-hidden rounded-[1.6rem] bg-ink [box-shadow:var(--shadow-hard-lg)]">
            <div className="flex items-center gap-2 border-b-2 border-ink bg-paper px-4 py-2.5">
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-tang" />
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-sun" />
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-mint" />
              <span className="ml-2 font-mono text-xs text-fog">lesson-0-the-fundamentals.mp4</span>
            </div>
            <div className="relative aspect-video">
              {hasVideo ? (
                <iframe
                  src={`https://www.loom.com/embed/${siteConfig.loomId}?hide_owner=true&hide_share=true&hideEmbedTopBar=true`}
                  title="lesson 0: the fundamentals"
                  allow="fullscreen"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    play("pop");
                    setPoked((p) => p + 1);
                  }}
                  className="group absolute inset-0 grid cursor-pointer place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,#4361ff_0,#121212_60%)] text-paper"
                  aria-label="lesson 0 is coming soon"
                >
                  <span aria-hidden className="absolute inset-0 bg-[url('/bg/dots.svg')] opacity-40 invert" />
                  <span className="relative flex flex-col items-center gap-f3 px-6 text-center">
                    <span className="grid h-20 w-20 place-items-center rounded-full border-[2.5px] border-paper bg-sun text-ink shadow-[4px_4px_0_0_#fff8ec] transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
                      <Play className="ml-1 h-8 w-8 fill-current" />
                    </span>
                    <span className="font-display text-2xl font-bold tracking-tight md:text-3xl">recording in progress…</span>
                    <span className="h-6 font-mono text-sm text-paper/70">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={poked}
                          initial={{ y: 8, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -8, opacity: 0 }}
                          className="block"
                        >
                          {poked === 0
                            ? "lesson 0 drops before the first session"
                            : pokeMessages[Math.min(poked - 1, pokeMessages.length - 1)]}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </span>
                  <span className="absolute top-4 right-4 flex items-center gap-2 rounded-full border-2 border-paper px-3 py-1 font-mono text-xs">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-tang" /> rec
                  </span>
                </button>
              )}
            </div>
          </div>

          <div data-chapters>
            <p className="text-lg leading-relaxed text-ink/80">
              before we meet, watch this. it&apos;s me talking over some slides: the fundamentals of ai, what
              &ldquo;vibecoding&rdquo; means, and how i went from copying homework answers to shipping actual things.
            </p>
            <ol className="mt-f4 space-y-f2">
              {chapters.map((c, i) => (
                <li
                  key={c.t}
                  data-chapter
                  className="flex items-center gap-f2 rounded-2xl border-2 border-ink bg-paper px-4 py-3 shadow-[2px_2px_0_0_var(--color-ink)]"
                >
                  <span className="font-mono text-xs text-fog">0{i + 1}</span>
                  <span className="font-display font-semibold leading-tight">{c.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
