/**
 * Flat, cute sticker characters for the kinetic headline: simple shapes with
 * little ink faces, in the site's palette.
 */
import type { SVGProps } from "react";

type StickerProps = SVGProps<SVGSVGElement>;

const INK = "#121212";

export function RingFlower(props: StickerProps) {
  const petals = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return <circle key={i} cx={50 + Math.cos(a) * 31} cy={50 + Math.sin(a) * 31} r={17} fill="#ff5a36" />;
  });
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      {petals}
      <circle cx={50} cy={50} r={27} fill="#ff5a36" />
      <circle cx={50} cy={50} r={18} fill="#fff8ec" />
      <circle cx={50} cy={50} r={9} fill="#ff5a36" />
    </svg>
  );
}

export function GreenFlower(props: StickerProps) {
  const petals = Array.from({ length: 8 }, (_, i) => (
    <ellipse key={i} cx={50} cy={24} rx={11} ry={22} fill="#2ec4a0" transform={`rotate(${i * 45} 50 50)`} />
  ));
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      {petals}
      <circle cx={50} cy={50} r={13} fill="#ffd23f" />
    </svg>
  );
}

export function SunFace(props: StickerProps) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <circle cx={50} cy={50} r={46} fill="#ffd23f" />
      <circle cx={36} cy={44} r={6} fill={INK} />
      <circle cx={64} cy={44} r={6} fill={INK} />
      <path d="M38 62 Q50 72 62 62" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
}

export function SleepyBlob(props: StickerProps) {
  return (
    <svg viewBox="0 0 100 70" aria-hidden {...props}>
      <path d="M4 70 C4 22 26 4 50 4 C74 4 96 22 96 70 Z" fill="#4361ff" />
      <path d="M30 42 Q37 49 44 42" fill="none" stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
      <path d="M56 42 Q63 49 70 42" fill="none" stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
    </svg>
  );
}

export function Starburst(props: StickerProps) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 48 : 26;
    return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <polygon points={pts} fill="#ff9ecf" />
    </svg>
  );
}
