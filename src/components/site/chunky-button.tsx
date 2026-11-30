"use client";

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { useSound } from "./sound";

const tones = {
  sun: "bg-sun text-ink",
  ink: "bg-ink text-paper",
  paper: "bg-paper text-ink",
  sky: "bg-sky text-paper",
  tang: "bg-tang text-ink",
  mint: "bg-mint text-ink",
  bubble: "bg-bubble text-ink",
} as const;

type Tone = keyof typeof tones;

type Common = { tone?: Tone; size?: "md" | "lg" };

const base =
  "press chunky inline-flex items-center justify-center gap-2 rounded-full font-display font-bold tracking-tight lowercase cursor-pointer disabled:cursor-not-allowed disabled:opacity-60";
const sizes = { md: "h-11 px-5 text-base", lg: "h-[3.4rem] px-7 text-lg" };

export function ChunkyButton({
  tone = "sun",
  size = "md",
  className,
  onClick,
  ...props
}: Common & ComponentPropsWithoutRef<"button">) {
  const { play } = useSound();
  return (
    <button
      className={cn(base, sizes[size], tones[tone], className)}
      // sound on press-down feels instant; keyboard presses (detail 0) play on click
      onPointerDown={() => play("click")}
      onClick={(e) => {
        if (e.detail === 0) play("click");
        onClick?.(e);
      }}
      {...props}
    />
  );
}

export function ChunkyLink({
  tone = "sun",
  size = "md",
  className,
  onClick,
  ...props
}: Common & ComponentPropsWithoutRef<"a">) {
  const { play } = useSound();
  return (
    <a
      className={cn(base, sizes[size], tones[tone], className)}
      // sound on press-down feels instant; keyboard presses (detail 0) play on click
      onPointerDown={() => play("click")}
      onClick={(e) => {
        if (e.detail === 0) play("click");
        onClick?.(e);
      }}
      {...props}
    />
  );
}

/** Small mono label that sits above section titles, like a sticker. */
export function Sticker({ children, tone = "paper", className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] shadow-[2px_2px_0_0_var(--color-ink)]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
