import React from "react";
import { CampusProvider } from "@/app/icpc_landing/src/context/CampusContext";
import { CampusGate } from "@/app/icpc_landing/src/components/ui/CampusGate";
import { LoadingScreen } from "@/app/icpc_landing/src/components/ui/LoadingScreen";
import { Header } from "@/app/icpc_landing/src/components/sections/Header";
import { HeroSection } from "@/app/icpc_landing/src/components/sections/HeroSection";
import { AboutSection } from "@/app/icpc_landing/src/components/sections/AboutSection";
import { HighlightsSection } from "@/app/icpc_landing/src/components/sections/HighlightsSection";
import { ScheduleSection } from "@/app/icpc_landing/src/components/sections/ScheduleSection";
import { VenueSection } from "@/app/icpc_landing/src/components/sections/VenueSection";
import { SponsorsSection } from "@/app/icpc_landing/src/components/sections/SponsorsSection";
import { FaqSection } from "@/app/icpc_landing/src/components/sections/FaqSection";
import { Footer } from "@/app/icpc_landing/src/components/sections/Footer";

export default function HomePage() {
  return (
    <CampusProvider>
      <LoadingScreen />
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <CampusGate>
          <AboutSection />
          <HighlightsSection />
          <ScheduleSection />
          <VenueSection />
          <SponsorsSection />
          <FaqSection />
        </CampusGate>
      </main>
      <CampusGate>
        <Footer />
      </CampusGate>
    </CampusProvider>
  );
}
