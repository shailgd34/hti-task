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
 * HTI One — Complete Editorial B2B SaaS Landing Page
 */
export default function HomePage() {
  return (
    <ActionModalProvider>
      <div className="flex min-h-screen flex-col">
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
