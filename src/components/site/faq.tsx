"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sticker } from "./chunky-button";
import { useSound } from "./sound";

const faqs = [
  {
    q: "do i need to know how to code?",
    a: "nope. zero. the whole point is that you describe what you want in plain english and ai writes the code. if you can type a message, you can do this.",
  },
  {
    q: "isn't this just a coding workshop?",
    a: "no. building an app is one part. the bigger idea is using ai as a creative partner: for writing, design, music, research, planning, and yes, code. most people only use it for homework answers. we're fixing that.",
  },
  {
    q: "idk what to build…",
    a: "perfect, nobody does at first. scroll up to the idea machine and swipe until something makes you laugh. weird, small and personal beats 'serious' every time.",
  },
  {
    q: "what does 'ship it' mean?",
    a: "it means your project goes on the internet with a real link anyone can open. not a screenshot. a real thing your friends can use on their phones.",
  },
  {
    q: "why is there marketing in an ai workshop?",
    a: "because building something nobody sees is sad. you'll learn how to get your first real users: how to talk about what you made, where to post it, and how to make people curious.",
  },
  {
    q: "what do i need to bring?",
    a: "nothing but yourself. we're in the school computer lab, so you'll use the computers there. just bring your weirdest idea.",
  },
  {
    q: "what's lesson 0?",
    a: "a short video at the top of this page. it covers the fundamentals so the live session can be all building. watch it before you come.",
  },
  {
    q: "what happens after i apply?",
    a: "i'll message you personally on whatever you pick in the form, and we'll talk through how the sessions will go. no spam, no group-chat-of-500.",
  },
];

export function Faq() {
  const { play } = useSound();
  return (
    <section id="faq" className="scroll-mt-24 border-t-[2.5px] border-ink bg-sky/10 py-f7">
      <div className="mx-auto grid max-w-[1100px] gap-f5 px-5 md:grid-cols-[1fr_1.618fr]">
        <div className="md:sticky md:top-32 md:self-start">
          <Sticker tone="bubble">faq</Sticker>
          <h2 className="mt-f3 font-display text-[clamp(2.2rem,5vw,4.236rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            questions you probably have.
          </h2>
          <p className="mt-f3 text-lg text-ink/70">still confused? apply anyway and ask me directly.</p>
        </div>

        <Accordion onValueChange={() => play("tick")} className="gap-f2">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`q${i}`}
              className="rounded-2xl border-[2.5px] border-ink bg-paper shadow-[4px_4px_0_0_var(--color-ink)] hover:shadow-[2px_2px_0_0_var(--color-ink)] data-[open]:bg-sun/40 data-[open]:shadow-[2px_2px_0_0_var(--color-ink)]"
            >
              <AccordionTrigger className="px-5 py-4 text-left font-display text-lg font-bold tracking-tight hover:bg-transparent data-[open]:bg-transparent">
                <span className="flex flex-1 items-baseline gap-3">
                  <span className="whitespace-nowrap font-mono text-xs font-normal text-fog">/ {String(i + 1).padStart(2, "0")}</span>
                  <span>{f.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-5 pb-5 text-base leading-relaxed text-ink/80">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
