import { Marquee } from "@/components/ui/marquee";
import { weirdIdeas } from "@/lib/site-config";

const dots = ["bg-sun", "bg-tang", "bg-sky", "bg-mint", "bg-bubble"];

export function IdeaStrip() {
  return (
    <div className="relative -rotate-[1.5deg] border-y-[2.5px] border-ink bg-ink py-3 text-paper">
      <Marquee pauseOnHover className="[--duration:55s] [--gap:2rem]">
        {weirdIdeas.map((idea, i) => (
          <span key={idea} className="flex items-center gap-8 font-display text-xl font-bold lowercase tracking-tight">
            {idea}
            <span aria-hidden className={`h-3 w-3 rounded-full border-2 border-paper ${dots[i % dots.length]}`} />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
