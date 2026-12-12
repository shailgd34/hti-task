"use client";

import React from "react";
import { Building2, Layers, Compass } from "lucide-react";
import { ContainerV2, SectionHeaderV2, ButtonV2 } from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";

export function TrustCompanySectionV2() {
  const { openModal } = useActionModalV2();

  return (
    <section
      id="about"
      className="border-b border-[#E9E9EC] bg-white py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Office Photography */}
          <div className="overflow-hidden rounded-[20px] border border-[#E9E9EC] bg-[#F9F9F9] lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src="/assets/images/trust-company.jpg"
                alt="Indian business operations leads reviewing notes together in a daylight studio"
                className="hti-photo-grade h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Verified Company Context (Zero fabricated logos, quotes, or statistics) */}
          <div className="lg:col-span-6">
            <SectionHeaderV2
              eyebrow="HIGH TECH INFOSYSTEMS PVT. LTD."
              heading="Built for the way businesses work."
              description="HTI One is built by High Tech Infosystems to help small and medium-sized businesses across India bring recruitment, calling, customer conversations, campaigns, and CRM together without stitched-together point tools."
            />

            <div className="mt-8 space-y-4 border-t border-[#E9E9EC] pt-6">
              {[
                {
                  icon: Building2,
                  title: "Designed for growing Indian SMBs",
                  detail:
                    "Built for staffing agencies, internal HR teams, customer support desks, BPOs, and sales operations across teams of 5 to 500 employees.",
                },
                {
                  icon: Layers,
                  title: "Connected module architecture",
                  detail:
                    "Adopt an individual module first or connect HRVeda, HTICall, HTIChat, HTIOmni, and HTICRM under one account as your operations expand.",
                },
                {
                  icon: Compass,
                  title: "Practical AI where work repeats",
                  detail:
                    "AI assists with everyday tasks like resume screening, first-round calls, and suggested inbox replies while teams remain in control.",
                },
              ].map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E9E9EC] bg-[#F9F9F9] text-[#C60F35]">
                      <Icon size={17} />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#1A1A31]">
                        {fact.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[21px] text-[#515164]">
                        {fact.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <ButtonV2
                variant="outline"
                size="md"
                withArrow
                onClick={() => openModal("book-demo")}
              >
                Speak with our product team
              </ButtonV2>
            </div>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
