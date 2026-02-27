/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Dark immersive environment with glowing cyan/purple accents
  - Matrix-inspired digital elements
  - Glassmorphism with neon glows
  - JetBrains Mono (display) + Space Grotesk (body)
*/

import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { FPGASection } from "@/components/sections/FPGASection";
import { CryptoEngineSection } from "@/components/sections/CryptoEngineSection";
import { RelaySection } from "@/components/sections/RelaySection";
import { ClientSection } from "@/components/sections/ClientSection";
import { IntegrationSection } from "@/components/sections/IntegrationSection";
import { ManagementSection } from "@/components/sections/ManagementSection";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ArchitectureSection />
        <FPGASection />
        <CryptoEngineSection />
        <RelaySection />
        <ClientSection />
        <IntegrationSection />
        <ManagementSection />
      </main>
      <Footer />
    </div>
  );
}
