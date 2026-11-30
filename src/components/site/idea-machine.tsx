"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Shuffle, ThumbsDown, ThumbsUp } from "lucide-react";
import CardSwipeDeck, { type CardSwipeDeckHandle } from "@/components/smoothui/card-swipe-deck";
import { ScrambleText } from "@/components/unlumen-ui/scramble-text";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";
import { ChunkyButton, Sticker } from "./chunky-button";
import { useSound } from "./sound";
import { weirdIdeas } from "@/lib/site-config";

const cardTones = ["bg-sun", "bg-bubble", "bg-mint", "bg-sky text-paper", "bg-tang", "bg-paper"];

function shuffled<T>(arr: readonly T[], seed: number) {
  const out = [...arr];
  let s = seed + 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function IdeaMachine() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const deck = useRef<CardSwipeDeckHandle>(null);
  const confetti = useRef<ConfettiRef>(null);
  const { play } = useSound();

  const ideas = useMemo(() => shuffled(weirdIdeas, round), [round]);
  const items = useMemo(
    () =>
      ideas.map((idea, i) => ({
        id: `${round}-${idea}`,
        content: (
          <div className={`flex h-full flex-col justify-between p-7 ${cardTones[i % cardTones.length]}`}>
            <span className="font-mono text-xs uppercase tracking-[0.14em] opacity-70">idea #{String(i + 1).padStart(2, "0")}</span>
            <p className="font-display text-[2rem] font-extrabold leading-[1.02] tracking-[-0.03em]">{idea}</p>
            <span className="font-mono text-xs opacity-70">← nah · build it →</span>
          </div>
        ),
      })),
    [ideas, round],
  );

  const onSwipe = (id: string, dir: "left" | "right") => {
    if (dir === "right") {
      const idea = ideas.find((x) => `${round}-${x}` === id) ?? null;
      setPicked(idea);
      play("success");
      void confetti.current?.fire({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#ffd23f", "#ff5a36", "#4361ff", "#2ec4a0", "#ff9ecf"],
      });
    } else {
      setSkipped((n) => n + 1);
      play("whoosh");
    }
  };

  const reshuffle = () => {
    setRound((r) => r + 1);
    setPicked(null);
    setSkipped(0);
  };

  return (
    <section id="ideas" className="relative scroll-mt-24 overflow-hidden border-y-[2.5px] border-ink bg-ink py-f7 text-paper">
      <Confetti ref={confetti} manualstart className="pointer-events-none absolute inset-0 z-20 h-full w-full" />
      <div className="mx-auto grid max-w-[1100px] items-center gap-f5 px-5 md:grid-cols-[1.618fr_1fr]">
        <div>
          <Sticker tone="sun">the idea machine</Sticker>
          <h2 className="mt-f3 font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            &ldquo;but idk what to build&rdquo;
          </h2>
          <p className="mt-f3 max-w-[30rem] text-lg leading-relaxed text-paper/75">
            that&apos;s fine. the best first project is a dumb one you actually care about. swipe right on something that
            makes you laugh, swipe left on the rest.
          </p>

          <div className="mt-f4 min-h-[8.5rem] rounded-[1.6rem] border-[2.5px] border-paper/25 p-f3">
            <AnimatePresence mode="wait">
              {picked ? (
                <motion.div
                  key={picked}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-sun">your project, if you want it:</p>
                  <ScrambleText
                    key={picked}
                    text={picked}
                    className="mt-2 block font-display text-2xl font-bold leading-tight md:text-3xl"
                    scrambledClassName="text-sun"
                  />
                  <p className="mt-2 text-sm text-paper/60">bring this to the workshop. we&apos;ll build it together.</p>
                </motion.div>
              ) : (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-sm text-paper/55"
                >
                  {skipped === 0
                    ? "your pick will show up here."
                    : skipped < 5
                      ? `skipped ${skipped}. picky. respect.`
                      : `skipped ${skipped}… maybe your own idea is the one?`}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex flex-col items-center gap-f5">
          <CardSwipeDeck
            key={round}
            ref={deck}
            items={items}
            labels={{ left: "nah", right: "build it" }}
            onSwipe={onSwipe}
            stackOffset={10}
            className="h-[380px] w-[290px] text-ink"
          />
          <div className="relative z-30 flex items-center gap-f2">
            <ChunkyButton tone="tang" aria-label="skip this idea" onClick={() => deck.current?.swipeLeft()} className="w-14 px-0">
              <ThumbsDown className="h-5 w-5" />
            </ChunkyButton>
            <ChunkyButton tone="paper" onClick={reshuffle}>
              <Shuffle className="h-4 w-4" /> shuffle
            </ChunkyButton>
            <ChunkyButton tone="sun" aria-label="build this idea" onClick={() => deck.current?.swipeRight()} className="w-14 px-0">
              <ThumbsUp className="h-5 w-5" />
            </ChunkyButton>
          </div>
        </div>
      </div>
    </section>
  );
}
