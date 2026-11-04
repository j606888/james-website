import type { Metadata } from "next";
import { SITE_DESCRIPTION, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { personJsonLd, professionalServiceJsonLd } from "@/lib/jsonld";
import Faq from "@/features/Home/Faq";
import FeaturedProjects from "@/features/Home/FeaturedProjects";
import Hero from "@/features/Home/Hero";
import HowIUseAI from "@/features/Home/HowIUseAI";
import Process from "@/features/Home/Process";
import Services from "@/features/Home/Services";
import TrustBoard from "@/features/Home/TrustBoard";
import Contact from "@/features/Home/Contact";

export const metadata: Metadata = pageMetadata({ description: SITE_DESCRIPTION, path: "/" });

export default function Home() {
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [personJsonLd(), professionalServiceJsonLd()] }} />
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
