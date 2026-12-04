"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { Logo } from "./logo";
import { ChunkyLink } from "./chunky-button";
import { useSound } from "./sound";
import { cn } from "@/lib/utils";

const links = [
  { href: "#lesson-0", label: "lesson 0" },
  { href: "#how", label: "how it works" },
  { href: "#ideas", label: "idea machine" },
  { href: "#faq", label: "faq" },
  { href: "#resources", label: "resources" },
];

export function Nav() {
  const { enabled, toggle, play } = useSound();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev);
  });

  // read the real scroll position once, after hydration (the server has no window)
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setScrolled(window.scrollY > 24), []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: hidden ? -96 : 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 34 }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-3"
    >
      <nav
        className={cn(
          "flex w-full max-w-[1100px] items-center justify-between gap-3 rounded-full border-2 border-ink px-3 py-2 pl-4 transition-[background-color,box-shadow] duration-300",
          scrolled ? "bg-paper/90 shadow-[4px_4px_0_0_var(--color-ink)] backdrop-blur" : "bg-paper",
        )}
      >
        <a href="#top" aria-label="soft launch, back to top">
          <Logo />
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onMouseEnter={() => play("tick")}
                className="rounded-full px-3 py-1.5 font-mono text-[13px] lowercase transition-colors hover:bg-sun"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={enabled}
            aria-label={enabled ? "turn sound off" : "turn sound on"}
            className={cn(
              "press grid h-10 w-10 place-items-center rounded-full border-2 border-ink shadow-[2px_2px_0_0_var(--color-ink)]",
              enabled ? "bg-mint" : "bg-paper",
            )}
          >
            {enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <ChunkyLink href="#apply" tone="ink" className="h-10 px-4 text-sm">
            apply
          </ChunkyLink>
        </div>
      </nav>
    </motion.header>
  );
}
