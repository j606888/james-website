import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Magnetic from "@/components/Magnetic";
import Reveal from "@/components/Reveal";
import About from "@/features/home/About";
import Contact from "@/features/home/Contact";
import Hero from "@/features/home/Hero";
import Marquee from "@/features/home/Marquee";
import MobileDock from "@/features/home/MobileDock";
import Numbers from "@/features/home/Numbers";
import Plans from "@/features/home/Plans";
import Services from "@/features/home/Services";
import SiteHeader from "@/features/home/SiteHeader";
import WorkStrip from "@/features/home/WorkStrip";
import { personJsonLd, professionalServiceJsonLd } from "@/lib/jsonld";
import { SITE_DESCRIPTION, SITE_OG_DESCRIPTION, SITE_OG_TITLE, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ogTitle: SITE_OG_TITLE,
  description: SITE_DESCRIPTION,
  ogDescription: SITE_OG_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [personJsonLd(), professionalServiceJsonLd()] }} />
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Numbers />
        <WorkStrip />
        <About />
        <Plans />
        <Contact />
      </main>
      <Footer />
      <MobileDock />
      <Reveal />
      <Magnetic />
    </>
  );
}
