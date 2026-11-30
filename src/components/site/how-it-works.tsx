"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Sticker } from "./chunky-button";

const steps = [
  {
    n: "01",
    title: "watch lesson 0",
    body: "the fundamentals video above. ai basics, vibecoding, and how i started. watch it before we meet.",
    tone: "bg-sky text-paper",
  },
  {
    n: "02",
    title: "come to the live session",
    body: "i show you, live, how i went from zero to building things. ask anything. nothing is a dumb question.",
    tone: "bg-sun",
  },
  {
    n: "03",
    title: "build something absurd",
    body: "pick a weird idea (or steal one from the idea machine) and build it with ai. you describe, ai writes the code.",
    tone: "bg-bubble",
  },
  {
    n: "04",
    title: "ship it & market it",
    body: "put it online with a real link, then learn how to get real people to actually use it. that part is a skill too.",
    tone: "bg-mint",
  },
];

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      // the line draws itself as you scroll down the steps
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-steps]", start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        const dot = el.querySelector("[data-dot]");
        const card = el.querySelector("[data-card]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 72%" } });
        tl.from(dot, { scale: 0, duration: 0.5, ease: "back.out(3)" }).from(
          card,
          { x: 55, rotate: 3, opacity: 0, duration: 0.7, ease: "power3.out" },
          "<0.05",
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="how" ref={root} className="scroll-mt-24 py-f7">
      <div className="mx-auto max-w-[1100px] px-5">
        <div className="grid gap-f5 md:grid-cols-[1fr_1.618fr]">
          <div className="md:sticky md:top-32 md:self-start">
            <Sticker tone="tang">how it works</Sticker>
            <h2 className="mt-f3 font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
              four steps. zero coding experience.
            </h2>
            <p className="mt-f3 max-w-[28rem] text-lg leading-relaxed text-ink/75">
              the workshop is built around doing, not listening. you leave with something real that you made, live on the
              internet.
            </p>
          </div>

          <ol data-steps className="relative space-y-f4 pl-f5">
            <span aria-hidden className="absolute top-2 bottom-2 left-[13px] w-[3px] rounded-full bg-ink/10" />
            <span
              aria-hidden
              data-line
              className="absolute top-2 bottom-2 left-[13px] w-[3px] origin-top rounded-full bg-ink"
            />
            {steps.map((s) => (
              <li key={s.n} data-step className="relative">
                <span
                  data-dot
                  aria-hidden
                  className={`absolute top-f3 -left-f5 grid h-[30px] w-[30px] place-items-center rounded-full border-[2.5px] border-ink ${s.tone}`}
                />
                <div data-card className={`chunky rounded-[1.6rem] p-f4 ${s.tone}`}>
                  <span className="font-mono text-sm opacity-70">{s.n}</span>
                  <h3 className="mt-1 font-display text-phi-1 font-bold leading-tight tracking-tight">{s.title}</h3>
                  <p className="mt-f2 max-w-[36rem] leading-relaxed opacity-85">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
