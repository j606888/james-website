import Faq from "@/features/Home/Faq";
import FeaturedProjects from "@/features/Home/FeaturedProjects";
import Hero from "@/features/Home/Hero";
import HowIUseAI from "@/features/Home/HowIUseAI";
import Process from "@/features/Home/Process";
import Services from "@/features/Home/Services";
import TrustBoard from "@/features/Home/TrustBoard";
import Contact from "@/features/LandingPage/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBoard />
      <Services />
      <FeaturedProjects />
      <HowIUseAI />
      <Process />
      <Faq />
      <Contact />
    </main>
  );
}
