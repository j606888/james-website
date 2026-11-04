import FeaturedProjects from "@/features/Home/FeaturedProjects";
import Hero from "@/features/Home/Hero";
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
      <Contact />
    </main>
  );
}
