"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** Free sound effects from Mixkit (mixkit.co, Mixkit Sound Effects Free License). */
const SOUNDS = {
  click: { src: "/sounds/click.mp3", volume: 0.5 },
  pop: { src: "/sounds/pop.mp3", volume: 0.5 },
  tick: { src: "/sounds/tick.mp3", volume: 0.35 },
  whoosh: { src: "/sounds/whoosh.mp3", volume: 0.35 },
  success: { src: "/sounds/success.mp3", volume: 0.5 },
} as const;

export type SoundName = keyof typeof SOUNDS;

type SoundContextValue = {
  enabled: boolean;
  toggle: () => void;
  play: (name: SoundName) => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);
const STORAGE_KEY = "soft-launch:sound";

export function SoundProvider({ children }: { children: ReactNode }) {
  // Off by default: people will open this in class.
  const [enabled, setEnabled] = useState(false);
  const cache = useRef<Partial<Record<SoundName, HTMLAudioElement>>>({});

  useEffect(() => {
    // localStorage only exists in the browser, so the saved choice is applied after hydration
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(window.localStorage.getItem(STORAGE_KEY) === "on");
  }, []);

  const play = useCallback(
    (name: SoundName) => {
      if (!enabled) return;
      const { src, volume } = SOUNDS[name];
      let base = cache.current[name];
      if (!base) {
        base = new Audio(src);
        cache.current[name] = base;
      }
      const node = base.cloneNode(true) as HTMLAudioElement;
      node.volume = volume;
      void node.play().catch(() => {});
    },
    [enabled],
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      if (next) {
        const node = new Audio(SOUNDS.pop.src);
        node.volume = SOUNDS.pop.volume;
        void node.play().catch(() => {});
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ enabled, toggle, play }), [enabled, toggle, play]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used inside <SoundProvider>");
  return ctx;
}
