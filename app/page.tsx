import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LaserDemo } from "@/components/LaserDemo";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { DownloadSection } from "@/components/DownloadSection";
import { PrivacyNetwork } from "@/components/PrivacyNetwork";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LaserDemo />
        <Features />
        <HowItWorks />
        <DownloadSection />
        <PrivacyNetwork />
        <About />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
