"use client";

import { Fragment, useRef, type ComponentType, type CSSProperties, type SVGProps } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { useSound } from "./sound";
import { GreenFlower, RingFlower, SleepyBlob, Starburst, SunFace } from "./stickers";

gsap.registerPlugin(useGSAP);

/**
 * Kinetic headline: every letter rolls up through a few random characters
 * (like an odometer) and lands slightly off its baseline before settling.
 * Sticker characters join in: one replaces a letter, one is an i-dot, others
 * perch on or peek out from behind words, and the final "." flies in.
 * Hover or tap a word to roll it again.
 */

type Sticker = ComponentType<SVGProps<SVGSVGElement>>;

// --- decorations, keyed by word (skipped if the tagline changes) -------------
/** A letter replaced by a sticker, like the asterisk in the reference. */
const LETTER_STICKERS: Record<string, { index: number; Sticker: Sticker; spin?: boolean }> = {
  something: { index: 1, Sticker: RingFlower, spin: true },
};
/** A letter "i" whose dot becomes a sticker. */
const DOT_STICKERS: Record<string, { index: number; Sticker: Sticker }> = {
  ship: { index: 2, Sticker: SunFace },
};
/** Stickers that perch on, or peek out from behind, a word. */
const PERCHED: Record<string, { Sticker: Sticker; style: CSSProperties; behind?: boolean }> = {
  build: { Sticker: GreenFlower, style: { left: "-0.1em", top: "-0.17em", width: "0.42em", rotate: "-16deg" } },
  "weird.": { Sticker: Starburst, style: { right: "-0.2em", top: "-0.1em", width: "0.32em" } },
  "real.": { Sticker: SleepyBlob, style: { right: "-0.6em", bottom: "0.1em", width: "0.52em" }, behind: true },
};
/** The headline's last character flies in from the side, like the "g" in the reference. */
const FLY_IN_LAST_CHAR = true;

// --- layout: each letter sits in a mask a little taller than the line, so -----
// ascenders, descenders and the roll all fit without changing the line height
const PAD_TOP = 0.12;
const PAD_BOTTOM = 0.2;
const ITEM_H = `calc(1lh + ${PAD_TOP + PAD_BOTTOM}em)`;

const SCRAMBLE = "abcdefghkmnoprstuvwxyz10?!";
/** Deterministic "random" so server and browser render the same characters. */
const seeded = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

type LetterSpec = {
  key: string;
  final: string;
  scramble: string[];
  Sticker?: Sticker;
  spin?: boolean;
  dot?: Sticker;
  flyIn?: boolean;
};

function buildLetters(word: string, wordIndex: number, isLastWord: boolean): LetterSpec[] {
  const chars = [...word];
  return chars.map((ch, i) => {
    const n = wordIndex * 31 + i;
    const swap = LETTER_STICKERS[word]?.index === i ? LETTER_STICKERS[word] : undefined;
    const dot = DOT_STICKERS[word]?.index === i ? DOT_STICKERS[word] : undefined;
    const flyIn = FLY_IN_LAST_CHAR && isLastWord && i === chars.length - 1;
    const count = flyIn ? 0 : 1 + Math.floor(seeded(n) * 3); // 1–3 wrong characters first
    return {
      key: `${wordIndex}-${i}`,
      final: dot ? "ı" : ch, // dotless i; the sticker is the dot
      scramble: Array.from({ length: count }, (_, k) => SCRAMBLE[Math.floor(seeded(n * 7 + k + 1) * SCRAMBLE.length)]),
      Sticker: swap?.Sticker,
      spin: swap?.spin,
      dot: dot?.Sticker,
      flyIn,
    };
  });
}

function Letter({ spec }: { spec: LetterSpec }) {
  const items = [...spec.scramble, spec.final];
  const finalIndex = items.length - 1;
  const glyph = (content: string, i: number) =>
    i === finalIndex && spec.Sticker ? (
      <spec.Sticker
        data-kspin={spec.spin ? "" : undefined}
        style={{ display: "inline-block", width: "0.6em", height: "0.6em", verticalAlign: "baseline" }}
      />
    ) : (
      content
    );

  return (
    <span
      data-kletter
      data-fly={spec.flyIn ? "" : undefined}
      className="relative inline-block align-top"
      style={{ margin: `-${PAD_TOP}em 0 -${PAD_BOTTOM}em` }}
    >
      <span className="relative block overflow-hidden" style={{ padding: `${PAD_TOP}em 0 ${PAD_BOTTOM}em` }}>
        {/* invisible copy of the final glyph sets the letter's width */}
        <span className="invisible block">{glyph(spec.final, finalIndex)}</span>
        <span
          data-kstrip
          data-total={items.length}
          className="absolute inset-x-0 top-0 flex flex-col items-center"
          // server render shows the final glyph, so the headline reads correctly before (or without) JS
          style={{ transform: `translateY(calc(${ITEM_H} * -${finalIndex}))` }}
        >
          {items.map((c, i) => (
            <span key={i} className="block whitespace-pre" style={{ height: ITEM_H, paddingTop: `${PAD_TOP}em` }}>
              {glyph(c, i)}
            </span>
          ))}
        </span>
      </span>
      {spec.dot && (
        <spec.dot
          data-ksticker
          className="pointer-events-none absolute left-1/2 z-10"
          style={{ width: "0.34em", height: "0.34em", top: "0.06em", translate: "-50% 0" }}
        />
      )}
    </span>
  );
}

export function KineticHeadline({ text, accentWord, className }: { text: string; accentWord?: string; className?: string }) {
  const root = useRef<HTMLHeadingElement>(null);
  const busy = useRef(new WeakSet<Element>());
  const { play } = useSound();
  const words = text.split(" ");

  const { contextSafe } = useGSAP(
    () => {
      const strips = gsap.utils.toArray<HTMLElement>("[data-kstrip]");
      const finalY = (el: HTMLElement) => -((Number(el.dataset.total) - 1) / Number(el.dataset.total)) * 100;
      // swap the server's calc() transform for GSAP-managed percentages
      strips.forEach((s) => gsap.set(s, { clearProps: "transform", yPercent: finalY(s) }));

      const stickers = gsap.utils.toArray<SVGElement>("[data-ksticker]");
      const idle = () => {
        stickers.forEach((s, i) =>
          gsap.to(s, { rotate: i % 2 ? 9 : -9, duration: 1.4 + i * 0.25, ease: "sine.inOut", yoyo: true, repeat: -1 }),
        );
        gsap.to("[data-kspin]", { rotate: 360, duration: 9, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      };

      const reveal = () => root.current?.classList.remove("kinetic-pending");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        reveal();
        return;
      }

      const fontPx = parseFloat(getComputedStyle(root.current!).fontSize);
      const tl = gsap.timeline({ delay: 0.45, onStart: reveal, onComplete: idle });
      const letters = gsap.utils.toArray<HTMLElement>("[data-kletter]");

      // Mix of entrances, spread evenly so neighbours differ: roll up from below
      // through wrong characters, drop in from above, or slide in from a side.
      const PATTERN = ["bottom", "left", "top", "bottom", "right", "bottom", "left", "right"] as const;
      letters.forEach((el, i) => {
        const strip = el.querySelector<HTMLElement>("[data-kstrip]")!;
        const total = Number(strip.dataset.total);
        if (el.hasAttribute("data-fly")) return;
        const start = i * 0.026 + gsap.utils.random(0, 0.12);
        const from = PATTERN[i % PATTERN.length];

        if (from === "bottom") {
          // from below, odometer-style, then a soft settle
          tl.fromTo(
            strip,
            { yPercent: 100 / total },
            { yPercent: finalY(strip), duration: 0.4 + (total - 1) * 0.12, ease: "back.out(1.5)" },
            start,
          ).fromTo(
            el,
            { y: gsap.utils.random(-0.05, 0.05) * fontPx },
            { y: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" },
            start + 0.28,
          );
        } else if (from === "top") {
          // from above: the final letter drops into its slot
          tl.fromTo(strip, { yPercent: -100 }, { yPercent: finalY(strip), duration: 0.5, ease: "back.out(1.6)" }, start);
        } else {
          // from the side, tilted, gliding into place
          const dir = from === "left" ? -1 : 1;
          gsap.set(strip, { yPercent: finalY(strip) });
          tl.fromTo(
            el,
            {
              x: dir * gsap.utils.random(0.5, 1.1) * fontPx,
              rotate: dir * gsap.utils.random(8, 22),
              opacity: 0,
            },
            { x: 0, rotate: 0, opacity: 1, duration: 0.6, ease: "back.out(1.7)" },
            start + 0.05,
          );
        }
      });

      tl.fromTo(
        "[data-fly]",
        { x: 1.3 * fontPx, y: -0.8 * fontPx, rotate: 220, opacity: 0 },
        { x: 0, y: 0, rotate: 0, opacity: 1, duration: 0.7, ease: "back.out(2.2)" },
        ">-0.35",
      ).fromTo(
        stickers,
        { scale: 0, rotate: -120 },
        { scale: 1, rotate: 0, duration: 0.6, ease: "back.out(2.6)", stagger: 0.1 },
        "<-0.25",
      );
    },
    { scope: root },
  );

  // contextSafe only wraps an event handler; the ref is read on hover/tap, not during render
  // eslint-disable-next-line react-hooks/refs
  const reroll = contextSafe((word: HTMLElement) => {
    if (busy.current.has(word) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    busy.current.add(word);
    play("tick");
    const strips = gsap.utils
      .toArray<HTMLElement>(word.querySelectorAll("[data-kletter]:not([data-fly]) [data-kstrip]"))
      .filter((s) => Number(s.dataset.total) > 1);
    const tl = gsap.timeline({ onComplete: () => void busy.current.delete(word) });
    strips.forEach((s, i) => {
      const total = Number(s.dataset.total);
      tl.fromTo(
        s,
        { yPercent: 100 / total },
        { yPercent: -((total - 1) / total) * 100, duration: 0.55 + (total - 2) * 0.08, ease: "back.out(1.4)" },
        i * 0.04,
      );
    });
    word.querySelectorAll("[data-ksticker]").forEach((s) =>
      tl.fromTo(s, { scale: 1.3 }, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" }, 0),
    );
  });

  return (
    <h1 ref={root} aria-label={text} className={cn("kinetic-pending", className)}>
      <span aria-hidden="true">
        {words.map((word, wi) => {
          const perch = PERCHED[word];
          return (
            <Fragment key={wi}>
              <span
                data-kword
                onPointerEnter={(e) => reroll(e.currentTarget)}
                className={cn("relative isolate inline-block whitespace-nowrap", word === accentWord && "text-tang")}
              >
                {buildLetters(word, wi, wi === words.length - 1).map((spec) => (
                  <Letter key={spec.key} spec={spec} />
                ))}
                {perch && (
                  <perch.Sticker
                    data-ksticker
                    className={cn("pointer-events-none absolute h-auto", perch.behind ? "-z-10" : "z-10")}
                    style={perch.style}
                  />
                )}
              </span>
              {wi < words.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </span>
    </h1>
  );
}
