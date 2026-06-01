import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Problem } from "@/components/sections/Problem";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";
import { About } from "@/components/sections/About";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PhotoBand } from "@/components/sections/PhotoBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Marquee />
      <Services />
      <PhotoBand
        src="/marketing/work-desk.jpg"
        alt="A clean wood-desk workspace with a laptop running code in a warm sunlit room"
      />
      <Pricing />
      <Process />
      <Work />
      <PhotoBand
        src="/marketing/mug-notebook.jpg"
        alt="A handwritten notebook open beside a laptop and a steaming Yellowstone mug, late-morning sun on the wood desk"
      />
      <About />
      <FAQ />
      <FinalCTA />
      <PhotoBand
        src="/marketing/coder-night.jpg"
        alt="A developer at a dual-monitor desk at night, focused on the editor with a city window behind"
      />
    </>
  );
}
