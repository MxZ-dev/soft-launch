import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { IdeaStrip } from "@/components/site/idea-strip";
import { LessonZero } from "@/components/site/lesson-zero";
import { IsIsnt } from "@/components/site/is-isnt";
import { HowItWorks } from "@/components/site/how-it-works";
import { IdeaMachine } from "@/components/site/idea-machine";
import { Host } from "@/components/site/host";
import { Faq } from "@/components/site/faq";
import { Apply } from "@/components/site/apply";
import { Footer } from "@/components/site/footer";
import { Resources } from "@/components/site/resources";
import { About } from "@/components/site/about";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <IdeaStrip />
        <LessonZero />
        <IsIsnt />
        <HowItWorks />
        <IdeaMachine />
        <Host />
        <Faq />
        <Apply />
        <Resources />
        <About />
      </main>
      <Footer />
    </>
  );
}
