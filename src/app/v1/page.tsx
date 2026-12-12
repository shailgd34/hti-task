import React from "react";
import {
  ActionModalProvider,
  SiteHeader,
  HeroSection,
  ProductSuiteSection,
  WorkflowAutomationSection,
  SolutionsSection,
  AdminConsoleSection,
  PricingSection,
  FaqSection,
  ConversionSection,
  SiteFooter,
} from "@/components/sections";

/**
 * Archived v1 Homepage preserved at /v1 while v2 (Radical Pink & Midnight) serves as main /.
 */
export default function LegacyV1HomePage() {
  return (
    <ActionModalProvider>
      <div className="theme-v1 flex min-h-screen flex-col bg-[#F6F7F2] text-[#18241D]">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <ProductSuiteSection />
          <WorkflowAutomationSection />
          <SolutionsSection />
          <AdminConsoleSection />
          <PricingSection />
          <FaqSection />
          <ConversionSection />
        </main>
        <SiteFooter />
      </div>
    </ActionModalProvider>
  );
}
