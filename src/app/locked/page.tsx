import type { Metadata } from "next";
import { Logo } from "@/components/site/logo";
import { UnlockForm } from "./unlock-form";

export const metadata: Metadata = {
  title: "soft launch — coming soon",
  robots: { index: false, follow: false },
};

export default function Locked() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-f6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[url('/bg/blobs.svg')] bg-cover bg-center" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-[url('/bg/dots.svg')]" />
      <div className="chunky w-full max-w-[440px] rounded-[1.6rem] bg-paper p-f4 text-center [box-shadow:var(--shadow-hard-lg)] md:p-f5">
        <Logo size="lg" className="flex-col gap-3" />
        <p className="mt-f4 font-display text-phi-1 font-extrabold leading-tight tracking-tight">
          shh. this is still a soft launch.
        </p>
        <p className="mt-f2 text-ink/70">it&apos;s not public yet. got the password?</p>
        <UnlockForm />
      </div>
    </main>
  );
}
