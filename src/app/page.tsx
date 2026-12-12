import React from "react";
import {
  ActionModalProviderV2,
  NavbarV2,
  HeroV2,
} from "@/components/v2";
import {
  ProductOverviewStripAx,
  AboutChallengeAx,
  CoreFeaturesAx,
  PlatformBentoAx,
  EcosystemDarkAx,
  HowItWorksAx,
  PricingAx,
  TeamsGridAx,
  FaqAx,
  FinalCtaAx,
  FooterAx,
} from "@/components/axnix";

/**
 * HTI One — Complete Axnix-Inspired SaaS Landing Page
 * Previous Forest + Lime design remains preserved at /v1.
 */
export default function HomePage() {
  return (
    <ActionModalProviderV2>
      <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
        <NavbarV2 />
        <main className="flex-1">
          <HeroV2 />
          <ProductOverviewStripAx />
          <AboutChallengeAx />
          <CoreFeaturesAx />
          <PlatformBentoAx />
          <EcosystemDarkAx />
          <HowItWorksAx />
          <PricingAx />
          <TeamsGridAx />
          <FaqAx />
          <FinalCtaAx />
        </main>
        <FooterAx />
      </div>
    </ActionModalProviderV2>
  );
}
