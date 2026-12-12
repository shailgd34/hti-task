"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { ContainerV2 } from "../v2/ui/PrimitivesV2";
import { AxStatusPill, AxReveal, AX_EASE, AX_VIEWPORT } from "./MotionAx";

interface AudienceCard {
  id: string;
  headline: string;
  description: string;
  role: string;
  focus: string;
  image: string;
  imageAlt: string;
  staggerOffset?: string;
}

const AUDIENCE_CARDS: AudienceCard[] = [
  {
    id: "staffing-agencies",
    headline:
      "Manage candidates, simplify resume screening and reduce repetitive screening calls.",
    description: "Built for recruiting teams handling multiple client mandates.",
    role: "Staffing and Recruitment Agencies",
    focus: "HRVeda, HTICall and HTIChat",
    image: "/assets/images/audience-staffing.jpg",
    imageAlt: "Recruitment specialists reviewing candidate pipelines in an office",
  },
  {
    id: "hr-teams",
    headline:
      "Manage job applications, candidate screening and interview communication with less manual work.",
    description: "Helps lean internal HR teams coordinate hiring reliably.",
    role: "Growing HR Teams",
    focus: "HRVeda, HTICall and HTIChat",
    image: "/assets/images/audience-hr.jpg",
    imageAlt: "HR team members collaborating together in a modern workspace",
    staggerOffset: "lg:mt-8",
  },
  {
    id: "support-teams",
    headline:
      "Manage business calls, WhatsApp messages and website conversations from connected tools.",
    description: "Keeps customer conversations organised in one shared inbox.",
    role: "Customer Support Teams",
    focus: "HTICall and HTIChat",
    image: "/assets/images/audience-support.jpg",
    imageAlt: "Customer support executive wearing a headset at a workstation",
  },
  {
    id: "sales-teams",
    headline:
      "Manage leads, customer information, campaigns and follow-ups.",
    description: "Helps sales teams stay aligned without switching tools.",
    role: "Sales Teams",
    focus: "HTICRM, HTIOmni and HTICall",
    image: "/assets/images/solutions-team.jpg",
    imageAlt: "Sales and operations team reviewing accounts at a shared table",
  },
  {
    id: "ops-managers",
    headline:
      "Manage campaigns, customer journeys and permissions across business calling and messaging tools.",
    description: "One admin console and single login across departments.",
    role: "Operations & BPO Teams",
    focus: "HTIOmni, HTICall and HTIChat",
    image: "/assets/images/trust-company.jpg",
    imageAlt: "Operations manager working on a laptop in a modern office",
    staggerOffset: "lg:mt-8",
  },
  {
    id: "founders-smb",
    headline:
      "Give Indian small and mid-sized businesses one platform for hiring, calls, conversations and CRM.",
    description: "Five connected products with one login and admin console.",
    role: "Business Owners & Founders",
    focus: "All five HTI One products",
    image: "/assets/images/hero-workplace.jpg",
    imageAlt:
      "Growing business team working together in a bright workspace",
  },
];

export function TeamsGridAx() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="solutions"
      className="overflow-x-clip bg-[#F8FAFC] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        {/* Centered Header matching Axnix Testimonial Stagger */}
        <div className="mx-auto max-w-[680px] text-center">
          <AxReveal direction="up" distance={30}>
            <AxStatusPill label="Who it's for" />
          </AxReveal>

          <AxReveal direction="up" distance={34} delay={0.07}>
            <h2 className="mt-5 text-[34px] leading-[1.15] font-medium tracking-[-0.02em] text-[#131225] md:text-[48px] md:leading-[57.6px]">
              Built for teams like yours.
            </h2>
          </AxReveal>

          <AxReveal direction="up" distance={26} delay={0.14}>
            <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-[24px] text-[#52525B]">
              Whether you manage recruitment, HR, customer support or sales, HTI One brings the tools your team needs together.
            </p>
          </AxReveal>
        </div>

        {/* 3-Column Staggered White Cards (col 1 left, col 2 up, col 3 right matching Axnix) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-start">
          {AUDIENCE_CARDS.map((card, idx) => {
            const col = idx % 3;
            const initialOffset =
              col === 0
                ? { x: -48, y: 0 }
                : col === 1
                ? { x: 0, y: 52 }
                : { x: 48, y: 0 };

            return (
              <motion.article
                key={card.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0.001, ...initialOffset }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={AX_VIEWPORT}
                transition={{
                  duration: 0.85,
                  delay: col === 1 ? 0.08 : 0,
                  ease: AX_EASE,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className={`flex flex-col justify-between rounded-[20px] border border-[#E4E4E7] bg-white p-7 transition-shadow hover:shadow-[0_14px_34px_-18px_rgba(19,18,37,0.12)] ${
                  card.staggerOffset ?? ""
                }`}
              >
                <div>
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#E8E5FF] text-[#4F46E5]">
                    <Quote size={16} className="fill-[#635BFF] text-[#635BFF]" />
                  </div>

                  <p className="mt-5 text-[15px] leading-[23px] tracking-[-0.01em] text-[#131225]">
                    {card.headline}
                  </p>
                  <p className="mt-2.5 text-[13px] leading-[19px] text-[#52525B]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E4E4E7] pt-5">
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-medium tracking-[-0.01em] text-[#131225]">
                      {card.role}
                    </div>
                    <div className="mt-0.5 truncate text-[12px] text-[#52525B]">
                      {card.focus}
                    </div>
                  </div>

                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#E4E4E7] bg-[#F5F5F7]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </ContainerV2>
    </section>
  );
}
