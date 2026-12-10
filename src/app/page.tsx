import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ServicesInteractive } from "@/components/sections/ServicesInteractive";
import { IndustriesIndex } from "@/components/sections/IndustriesIndex";
import { StatementSection } from "@/components/sections/StatementSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ClosingCta } from "@/components/sections/ClosingCta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedWork />
      <ServicesInteractive />
      <IndustriesIndex />
      <StatementSection />
      <ProcessTimeline />
      <ClosingCta />
    </>
  );
}
