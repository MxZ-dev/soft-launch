"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, Play } from "lucide-react";
import { TextLoop } from "@/components/ui/text-loop";
import { Magnetic } from "@/components/ui/magnetic";
import { ChunkyLink, Sticker } from "./chunky-button";
import { siteConfig, weirdIdeas } from "@/lib/site-config";

const HeroRocket = dynamic(() => import("@/components/three/hero-rocket"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

gsap.registerPlugin(useGSAP);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.5 });
      tl.from("[data-word]", { yPercent: 115, rotate: 4, duration: 0.9, stagger: 0.06 })
        .from("[data-fade]", { y: 21, opacity: 0, duration: 0.7, stagger: 0.08 }, "-=0.5")
        .from("[data-blob]", { scale: 0.6, opacity: 0, duration: 1.2, ease: "elastic.out(1, 0.5)" }, 0.2)
        .from("[data-stage]", { scale: 0.85, opacity: 0, duration: 1, ease: "back.out(1.6)" }, 0.4);

      // blobs drift slower than the page = cheap parallax
      gsap.to("[data-blob]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  const words = siteConfig.tagline.split(" ");

  return (
    <section id="top" ref={root} className="relative overflow-hidden pt-[130px] pb-f6 md:pt-[150px]">
      <div
        data-blob
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/bg/blobs.svg')] bg-cover bg-center opacity-90"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-[url('/bg/dots.svg')]" />

      <div className="mx-auto grid max-w-[1100px] items-center gap-f5 px-5 md:grid-cols-[1.618fr_1fr] [&>*]:min-w-0">
        <div>
          <div data-fade>
            <Sticker tone="sun">✦ a student-run ai workshop</Sticker>
          </div>

          <h1 className="mt-f3 font-display text-[clamp(2.75rem,7.6vw,6.854rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                <span data-word className={`inline-block ${w === "weird." ? "text-tang" : ""}`}>
                  {w}
                  {i < words.length - 1 ? " " : ""}
                </span>
              </span>
            ))}
          </h1>

          <div data-fade className="mt-f4 flex flex-wrap items-center gap-x-2 gap-y-1 font-display text-phi-1 font-semibold leading-tight">
            <span className="text-fog">like</span>
            <TextLoop interval={2.4} className="min-w-0 max-w-full whitespace-normal text-ink">
              {weirdIdeas.slice(0, 8).map((idea) => (
                <span key={idea} className="underline decoration-sun decoration-[6px] underline-offset-[6px]">
                  {idea}
                </span>
              ))}
            </TextLoop>
          </div>

          <p data-fade className="mt-f4 max-w-[34rem] text-lg leading-relaxed text-ink/80">
            a workshop for students who want to use ai for{" "}
            <s className="decoration-tang decoration-[3px]">just homework answers</s>{" "}
            <mark className="rounded-md bg-sun px-1 text-ink">way more than that</mark>. you&apos;ll build something
            absurd, put it on the internet, and get real people to use it.{" "}
            <span className="font-semibold text-ink underline decoration-sky decoration-[3px] underline-offset-4">
              no coding experience needed.
            </span>
          </p>

          <div data-fade className="mt-f5 flex flex-wrap items-center gap-f3">
            <Magnetic intensity={0.25} range={120}>
              <ChunkyLink href="#apply" size="lg" tone="ink">
                apply for a spot →
              </ChunkyLink>
            </Magnetic>
            <ChunkyLink href="#lesson-0" size="lg" tone="paper">
              <Play className="h-4 w-4 fill-current" /> watch lesson 0
            </ChunkyLink>
          </div>
        </div>

        <div data-stage className="relative mx-auto aspect-square w-full max-w-[420px]">
          <div className="chunky absolute inset-[6%] rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-mint" />
          <div className="absolute inset-0">
            <HeroRocket />
          </div>
          <span className="absolute -bottom-2 left-2 rotate-[-6deg]">
            <Sticker tone="paper">3d, built with ai ↑</Sticker>
          </span>
        </div>
      </div>

      <a
        href="#lesson-0"
        aria-label="scroll to lesson 0"
        className="mx-auto mt-f6 hidden w-fit animate-bounce md:block"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
}
