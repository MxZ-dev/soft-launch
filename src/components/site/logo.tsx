"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { useSound } from "./sound";

gsap.registerPlugin(useGSAP);

type LogoProps = {
  className?: string;
  /** Play the drop-in intro on mount. */
  intro?: boolean;
  size?: "sm" | "lg";
};

/**
 * The soft launch mark: a squishy little rocket that squashes before it
 * takes off (a "soft" launch), next to a bouncy lowercase wordmark.
 */
export function Logo({ className, intro = true, size = "sm" }: LogoProps) {
  const root = useRef<HTMLSpanElement>(null);
  const launching = useRef(false);
  const { play } = useSound();

  const { contextSafe } = useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.to("[data-flame]", {
        scaleY: 0.72,
        scaleX: 1.12,
        transformOrigin: "50% 0%",
        duration: 0.16,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      if (!intro || reduce) return;

      const tl = gsap.timeline({ defaults: { ease: "back.out(2.2)" } });
      tl.from("[data-rocket]", { y: -40, opacity: 0, duration: 0.6, ease: "bounce.out" })
        .to("[data-rocket]", { scaleY: 0.82, scaleX: 1.14, duration: 0.12, ease: "power2.out" }, "-=0.05")
        .to("[data-rocket]", { scaleY: 1, scaleX: 1, duration: 0.5, ease: "elastic.out(1, 0.35)" })
        .from(
          "[data-letter]",
          { yPercent: 110, rotate: () => gsap.utils.random(-18, 18), opacity: 0, duration: 0.5, stagger: 0.035 },
          "<-0.35",
        );
    },
    { scope: root },
  );

  // contextSafe only wraps an event handler; the ref is read on hover/click, not during render
  // eslint-disable-next-line react-hooks/refs
  const launch = contextSafe(() => {
    if (launching.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    launching.current = true;
    play("whoosh");
    gsap
      .timeline({ onComplete: () => void (launching.current = false) })
      // squash — the "soft" part
      .to("[data-rocket]", { scaleY: 0.74, scaleX: 1.2, y: 3, duration: 0.14, ease: "power2.in" })
      // launch
      .to("[data-rocket]", { scaleY: 1.18, scaleX: 0.86, y: -22, duration: 0.22, ease: "power3.out" })
      .to("[data-flame]", { scale: 1.7, duration: 0.2 }, "<")
      .to("[data-trail]", { scaleY: 1, opacity: 1, duration: 0.18 }, "<")
      // float back down, bounce on landing
      .to("[data-rocket]", { y: 0, scaleY: 1, scaleX: 1, duration: 0.7, ease: "bounce.out" })
      .to("[data-flame]", { scale: 1, duration: 0.3 }, "<")
      .to("[data-trail]", { scaleY: 0, opacity: 0, duration: 0.3 }, "<")
      .to("[data-letter]", { y: -6, duration: 0.14, stagger: 0.025, yoyo: true, repeat: 1, ease: "power1.out" }, "<0.1");
  });

  const big = size === "lg";

  return (
    <span
      ref={root}
      onMouseEnter={launch}
      onClick={launch}
      className={cn("inline-flex select-none items-center gap-2", className)}
      aria-label="soft launch"
      role="img"
    >
      <svg
        viewBox="0 0 64 72"
        className={cn("overflow-visible", big ? "h-28 w-28" : "h-9 w-9")}
        aria-hidden
      >
        <g data-rocket style={{ transformOrigin: "32px 46px", transformBox: "view-box" }}>
          <rect data-trail x="29" y="52" width="6" height="16" rx="3" fill="#121212" opacity="0" style={{ transform: "scaleY(0)", transformOrigin: "32px 52px", transformBox: "view-box" }} />
          <g data-flame style={{ transformBox: "view-box", transformOrigin: "32px 44px" }}>
            <path d="M25 44 Q32 64 39 44 Z" fill="#ff5a36" stroke="#121212" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M29 44 Q32 54 35 44 Z" fill="#ffd23f" />
          </g>
          <path d="M22 32 L13 45 Q12 47 14 47 L23 44 Z" fill="#4361ff" stroke="#121212" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M42 32 L51 45 Q52 47 50 47 L41 44 Z" fill="#4361ff" stroke="#121212" strokeWidth="2.5" strokeLinejoin="round" />
          <path
            d="M32 5 C43 13 46 28 42.5 44 Q32 47 21.5 44 C18 28 21 13 32 5 Z"
            fill="#ffd23f"
            stroke="#121212"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="24" r="6" fill="#fff8ec" stroke="#121212" strokeWidth="2.5" />
          <circle cx="34" cy="22" r="1.6" fill="#121212" />
          <path d="M25 13 Q28 9 31 8" fill="none" stroke="#fff8ec" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
      <span
        className={cn(
          "font-display font-extrabold leading-none tracking-[-0.04em]",
          big ? "text-[2.6rem]" : "text-[1.35rem]",
        )}
      >
        <span className="inline-flex overflow-hidden pb-[0.08em]">
          {"soft".split("").map((ch, i) => (
            <span key={`s${i}`} data-letter className="inline-block">
              {ch}
            </span>
          ))}
          <span className="inline-block w-[0.28em]" />
          {"launch".split("").map((ch, i) => (
            <span key={`l${i}`} data-letter className={cn("inline-block", i === 0 && "text-tang")}>
              {ch}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
