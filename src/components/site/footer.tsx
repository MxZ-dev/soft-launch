import { Logo } from "./logo";
import { ChunkyLink } from "./chunky-button";

export function Footer() {
  return (
    <footer className="relative bg-ink text-paper">
      <div aria-hidden className="h-[90px] w-full rotate-180 bg-[url('/bg/waves-paper.svg')] bg-[length:100%_100%]" />
      <div className="mx-auto max-w-[1100px] px-5 pt-f5 pb-f4">
        <p className="font-display text-[clamp(2.4rem,7vw,6.854rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          stop asking ai for homework answers.
          <br />
          <span className="text-sun">make something weird.</span>
        </p>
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
