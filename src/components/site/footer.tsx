"use client";

import { TextLoop } from "@/components/ui/text-loop";
import { endingWords } from "@/lib/site-config";
import { Logo } from "./logo";
import { ChunkyLink } from "./chunky-button";

export function Footer() {
  return (
    <footer className="relative bg-ink text-paper">
      <div aria-hidden className="h-[90px] w-full rotate-180 bg-[url('/bg/waves-paper.svg')] bg-[length:100%_100%]" />
      <div className="mx-auto max-w-[1100px] px-5 pt-f5 pb-f4">
        {/* a div, not a <p>: the word loop renders a block element inside */}
        <div className="font-display text-[clamp(2.4rem,7vw,6.854rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          stop asking ai for homework answers.
          <br />
          <span className="text-sun">
            make something{" "}
            <s className="decoration-tang decoration-[0.09em] opacity-60">weird</s>{" "}
            <span className="inline-block rounded-[0.14em] bg-sun px-[0.12em] text-ink">
              <TextLoop interval={1.6}>
                {endingWords.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </TextLoop>
            </span>
            .
          </span>
        </div>
        <div className="mt-f5">
          <ChunkyLink href="#apply" tone="sun" size="lg" className="shadow-[4px_4px_0_0_#fff8ec]">
            apply for a spot →
          </ChunkyLink>
        </div>
        <div className="mt-f6 flex flex-col items-start justify-between gap-f3 border-t-2 border-paper/20 pt-f4 md:flex-row md:items-center">
          <span className="rounded-full bg-paper px-3 py-1.5 text-ink">
            <Logo intro={false} />
          </span>
          <p className="font-mono text-xs text-paper/60">
            made by a student, with ai. every pixel. · sounds from mixkit
          </p>
        </div>
      </div>
    </footer>
  );
}
