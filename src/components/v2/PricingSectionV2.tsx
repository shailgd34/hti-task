"use client";

import React from "react";
import { Check } from "lucide-react";
import { ContainerV2, SectionHeaderV2, ButtonV2 } from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";

export function PricingSectionV2() {
  const { openModal } = useActionModalV2();

  const scrollToEcosystem = () => {
    const el = document.getElementById("platform");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="pricing"
      className="border-b border-[#E9E9EC] bg-[#F9F9F9] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <SectionHeaderV2
          eyebrow="FLEXIBLE BY DESIGN"
          heading="Start with what you need. Grow when you're ready."
          description="Choose individual products or explore the complete HTI One suite based on your business requirements."
        />

        {/* Refined 3-Column Comparison Layout (No invented prices, limits, or trial days) */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#D3D3D8] bg-white lg:grid-cols-3">
          {/* Option 1: Start Free (Visually Prominent Entry Point) */}
          <div className="flex flex-col justify-between border-b border-[#E9E9EC] bg-[#1A1A31] p-7 text-white md:p-9 lg:border-b-0 lg:border-r">
            <div>
              <span className="inline-block rounded-[6px] bg-[#FF355E] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                Entry Point
              </span>
              <h3 className="v2-h4 mt-4 text-white">Start Free</h3>
              <p className="mt-2 text-[15px] leading-[23px] text-[#E3E3EF]">
                Explore HTI One directly and get familiar with the unified workspace for your team.
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/15 pt-6 text-[14px] text-[#E3E3EF]">
                {[
                  "Explore HTI One workspace navigation",
                  "Get familiar with the platform interface",
                  "Preview connected product workflows",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#FFD7DF]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4">
              <ButtonV2
                variant="inverse"
                size="lg"
                withArrow
                className="w-full"
                onClick={() => openModal("start-free")}
              >
                Start free
              </ButtonV2>
            </div>
          </div>

          {/* Option 2: Individual Products */}
          <div className="flex flex-col justify-between border-b border-[#E9E9EC] bg-white p-7 md:p-9 lg:border-b-0 lg:border-r">
            <div>
              <span className="inline-block rounded-[6px] bg-[#F4F4F5] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#515164]">
                Focused Adoption
              </span>
              <h3 className="v2-h4 mt-4 text-[#1A1A31]">Individual Products</h3>
              <p className="mt-2 text-[15px] leading-[23px] text-[#515164]">
                Adopt the standalone tool your department needs right now without disrupting existing processes.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#E9E9EC] pt-6 text-[14px] text-[#1A1A31]">
                {[
                  "Choose products based on your business needs",
                  "Start with relevant hiring, calling, or chat tools",
                  "Expand into other modules whenever ready",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#C60F35]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4">
              <ButtonV2
                variant="outline"
                size="lg"
                withArrow
                className="w-full"
                onClick={scrollToEcosystem}
              >
                Explore products
              </ButtonV2>
            </div>
          </div>

          {/* Option 3: Complete Suite */}
          <div className="flex flex-col justify-between bg-[#FAF2F4] p-7 md:p-9">
            <div>
              <span className="inline-block rounded-[6px] bg-[#FFEBEF] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C60F35]">
                Connected Platform
              </span>
              <h3 className="v2-h4 mt-4 text-[#1A1A31]">Complete Suite</h3>
              <p className="mt-2 text-[15px] leading-[23px] text-[#515164]">
                Bring HRVeda, HTICall, HTIChat, HTIOmni, and HTICRM together for company-wide operations.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#FFD7DF] pt-6 text-[14px] text-[#1A1A31]">
                {[
                  "Explore all five connected products",
                  "Discuss your team's workflow requirements",
                  "Get a guided walkthrough tailored to your business",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#C60F35]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4">
              <ButtonV2
                variant="primary"
                size="lg"
                withArrow
                className="w-full"
                onClick={() => openModal("book-demo")}
              >
                Book a demo
              </ButtonV2>
            </div>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
