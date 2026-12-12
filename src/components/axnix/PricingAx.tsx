"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { ContainerV2, ButtonV2 } from "../v2/ui/PrimitivesV2";
import { useActionModalV2 } from "../v2/ActionModalProviderV2";
import { AxStatusPill, AxReveal, AX_EASE, AX_VIEWPORT } from "./MotionAx";

interface PlanOption {
  id: string;
  tier: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  ctaMode: "start-free" | "book-demo";
  ctaHref?: string;
  featured?: boolean;
  bullets: string[];
}

const PLANS: PlanOption[] = [
  {
    id: "start-free",
    tier: "Option 01",
    headline: "Free to Start",
    subline: "Explore HTI One and get started.",
    ctaLabel: "Start free",
    ctaMode: "start-free",
    featured: false,
    bullets: [
      "One login and admin console",
      "Connect hiring, calls and conversations",
      "Choose individual products as needed",
      "Book a walkthrough anytime",
    ],
  },
  {
    id: "individual",
    tier: "Option 02",
    headline: "Individual Products",
    subline: "Choose the products your business needs.",
    ctaLabel: "Explore products",
    ctaMode: "start-free",
    ctaHref: "#platform",
    featured: true,
    bullets: [
      "HRVeda for recruitment and screening",
      "HTICall for calls and AI voice agents",
      "HTIChat & HTIOmni for conversations",
      "HTICRM for contacts and sales pipeline",
    ],
  },
  {
    id: "complete-suite",
    tier: "Option 03",
    headline: "Complete Suite",
    subline:
      "Bring all five products together in one connected platform.",
    ctaLabel: "Book a demo",
    ctaMode: "book-demo",
    featured: false,
    bullets: [
      "All five HTI One products unified",
      "Connected AI workflows across teams",
      "One login across your organisation",
      "Book a demo for your team",
    ],
  },
];

export function PricingAx() {
  const { openModal } = useActionModalV2();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      className="overflow-x-clip bg-[#F8FAFC] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        {/* Centered Header matching Axnix Pricing stagger */}
        <div className="mx-auto max-w-[640px] text-center">
          <AxReveal direction="up" distance={40}>
            <AxStatusPill label="Pricing" />
          </AxReveal>

          <AxReveal direction="up" distance={44} delay={0.07}>
            <h2 className="mt-5 text-[34px] leading-[1.15] font-medium tracking-[-0.02em] text-[#131225] md:text-[48px] md:leading-[57.6px]">
              Choose what works for your business.
            </h2>
          </AxReveal>

          <AxReveal direction="up" distance={28} delay={0.14}>
            <p className="mx-auto mt-4 max-w-[480px] text-[16px] leading-[24px] text-[#52525B]">
              Start free, choose individual products or explore the complete HTI One suite.
            </p>
          </AxReveal>
        </div>

        {/* 3-Column Rounded-[30px] Grid with Axnix horizontal inward convergence */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((plan, idx) => {
            const isDark = Boolean(plan.featured);
            const initialOffset =
              idx === 0
                ? { x: -56, y: 0 }
                : idx === 2
                ? { x: 56, y: 0 }
                : { x: 0, y: 38 };

            return (
              <motion.div
                key={plan.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0.001, ...initialOffset }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={AX_VIEWPORT}
                transition={{
                  duration: 0.9,
                  delay: idx === 1 ? 0.08 : 0,
                  ease: AX_EASE,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`flex flex-col justify-between rounded-[30px] border p-8 transition-shadow md:p-9 ${
                  isDark
                    ? "border-[#312E81] bg-[#181825] text-white shadow-[0_24px_48px_-24px_rgba(49,46,129,0.45)]"
                    : "border-[#E4E4E7] bg-white text-[#131225] hover:shadow-[0_14px_34px_-18px_rgba(19,18,37,0.12)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[16px] font-medium tracking-[-0.01em] ${
                        isDark ? "text-white" : "text-[#131225]"
                      }`}
                    >
                      {plan.tier}
                    </span>
                    {isDark && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[12px] font-medium text-[#E8E5FF]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8]" />
                        Choose tools
                      </span>
                    )}
                  </div>

                  <div className="mt-6">
                    <div
                      className={`text-[36px] leading-[1.1] font-medium tracking-[-0.03em] md:text-[42px] ${
                        isDark ? "text-white" : "text-[#131225]"
                      }`}
                    >
                      {plan.headline}
                    </div>
                    <p
                      className={`mt-3 text-[14px] leading-[21px] ${
                        isDark ? "text-[#A1A1AA]" : "text-[#52525B]"
                      }`}
                    >
                      {plan.subline}
                    </p>
                  </div>

                  <div className="mt-7">
                    <ButtonV2
                      variant={isDark ? "inverse-outline" : "primary"}
                      size="lg"
                      onClick={() => {
                        if (plan.ctaHref) {
                          document
                            .querySelector(plan.ctaHref)
                            ?.scrollIntoView({ behavior: "smooth" });
                        } else {
                          openModal(plan.ctaMode);
                        }
                      }}
                      className={`w-full rounded-full ${
                        isDark
                          ? "border-white/30 bg-transparent text-white hover:bg-white/10"
                          : ""
                      }`}
                    >
                      {plan.ctaLabel}
                    </ButtonV2>
                  </div>

                  <div
                    className={`my-7 h-px w-full ${
                      isDark ? "bg-white/15" : "bg-[#E4E4E7]"
                    }`}
                  />

                  <ul className="space-y-3.5">
                    {plan.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[14px] leading-[20px]"
                      >
                        <Check
                          size={16}
                          className={`mt-0.5 shrink-0 ${
                            isDark ? "text-[#A78BFA]" : "text-[#4F46E5]"
                          }`}
                        />
                        <span
                          className={
                            isDark ? "text-[#E4E4E7]" : "text-[#52525B]"
                          }
                        >
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </ContainerV2>
    </section>
  );
}
