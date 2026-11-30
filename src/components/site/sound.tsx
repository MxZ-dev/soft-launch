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

/**
 * Sounds are decoded once into Web Audio buffers, so playing one is instant.
 * (Creating a new <audio> element per click made every sound start late.)
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private buffers = new Map<SoundName, AudioBuffer>();
  private loading: Promise<void> | null = null;

  private context() {
    if (!this.ctx) this.ctx = new AudioContext({ latencyHint: "interactive" });
    return this.ctx;
  }

  load() {
    if (this.loading) return this.loading;
    const ctx = this.context();
    this.loading = Promise.all(
      (Object.keys(SOUNDS) as SoundName[]).map(async (name) => {
        const res = await fetch(SOUNDS[name].src);
        const data = await res.arrayBuffer();
        this.buffers.set(name, await ctx.decodeAudioData(data));
      }),
    ).then(() => undefined);
    return this.loading;
  }

  /** Browsers only allow audio after a tap/click, so wake the context on each play. */
  play(name: SoundName) {
    const ctx = this.context();
    if (ctx.state === "suspended") void ctx.resume();
    const buffer = this.buffers.get(name);
    if (!buffer) {
      void this.load();
      return;
    }
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = SOUNDS[name].volume;
    source.buffer = buffer;
    source.connect(gain).connect(ctx.destination);
    source.start();
  }
}

export function SoundProvider({ children }: { children: ReactNode }) {
  // Off by default: people will open this in class.
  const [enabled, setEnabled] = useState(false);
  const engine = useRef<SoundEngine | null>(null);

  const getEngine = useCallback(() => {
    if (!engine.current) engine.current = new SoundEngine();
    return engine.current;
  }, []);

  useEffect(() => {
    let on = false;
    try {
      on = window.localStorage.getItem(STORAGE_KEY) === "on";
    } catch {
      // storage can be blocked (private mode, embedded previews); default to off
    }
    // localStorage only exists in the browser, so the saved choice is applied after hydration
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(on);
    if (!on) return;
    // Preload so the first click is already instant. The context starts
    // suspended until the visitor interacts; play() resumes it.
    const wake = () => {
      void getEngine().load();
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
    window.addEventListener("pointerdown", wake, { once: true });
    window.addEventListener("keydown", wake, { once: true });
    return () => {
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [getEngine]);

  const play = useCallback(
    (name: SoundName) => {
      if (!enabled) return;
      getEngine().play(name);
    },
    [enabled, getEngine],
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      } catch {
        // can't remember the choice; sound still toggles for this visit
      }
      if (next) {
        const e = getEngine();
        void e.load().then(() => e.play("pop"));
      }
      return next;
    });
  }, [getEngine]);

  const value = useMemo(() => ({ enabled, toggle, play }), [enabled, toggle, play]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used inside <SoundProvider>");
  return ctx;
}
