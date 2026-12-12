"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  GitBranch,
  Kanban,
  FileText,
} from "lucide-react";
import { ContainerV2, ProductIconV2 } from "../v2/ui/PrimitivesV2";
import type { ProductIdV2 } from "@/lib/tokens-v2";
import { AxStatusPill, AxReveal, AX_EASE, AX_VIEWPORT } from "./MotionAx";

interface FeatureStackCard {
  id: ProductIdV2;
  pill: string;
  heading: string;
  description: string;
  footerNote: string;
  useGreenBackdrop: boolean;
  previewTitle: string;
  previewHighlight: string;
  previewItems: readonly { label: string; badge: string }[];
}

const FEATURE_CARDS: readonly FeatureStackCard[] = [
  {
    id: "hrveda",
    pill: "HRVeda · Recruitment",
    heading: "Make hiring easier.",
    description:
      "Manage job postings, applications and candidate screening in one place. Let AI help with repetitive screening tasks.",
    footerNote:
      "Job postings · Candidate management · AI resume screening · Client & vendor portals",
    useGreenBackdrop: false,
    previewTitle: "Applications received",
    previewHighlight: "Resume screening",
    previewItems: [
      { label: "Job postings & applications", badge: "Applications received" },
      { label: "Candidate resume check", badge: "Resume screening" },
      { label: "Shortlisted candidate review", badge: "Screening completed" },
    ],
  },
  {
    id: "hticall",
    pill: "HTICall · Business calling",
    heading: "Manage business calls with less effort.",
    description:
      "Make business calls, access call recordings and use AI voice agents to handle repetitive screening calls.",
    footerNote:
      "Business calling · Call recordings · AI voice agents · Candidate screening calls",
    useGreenBackdrop: true,
    previewTitle: "Incoming call",
    previewHighlight: "AI voice agents",
    previewItems: [
      { label: "Business calling & routing", badge: "Incoming call" },
      { label: "AI candidate screening call", badge: "Call completed" },
      { label: "Call recordings & notes", badge: "Saved" },
    ],
  },
  {
    id: "htichat",
    pill: "HTIChat · Customer conversations",
    heading: "All your conversations in one inbox.",
    description:
      "Manage WhatsApp and website messages from one place. Use AI assistance to help answer common customer questions.",
    footerNote:
      "WhatsApp messaging · Website chat · Unified inbox · AI chat assistance",
    useGreenBackdrop: false,
    previewTitle: "New conversation",
    previewHighlight: "Unified inbox",
    previewItems: [
      { label: "WhatsApp customer message", badge: "New conversation" },
      { label: "Website chat inquiry", badge: "AI reply draft" },
      { label: "Candidate interview invitation", badge: "Interview scheduled" },
    ],
  },
  {
    id: "htiomni",
    pill: "HTIOmni · Customer campaigns",
    heading: "Reach customers on the right channels.",
    description:
      "Create and manage campaigns across WhatsApp, SMS, email and app notifications from one place.",
    footerNote:
      "WhatsApp campaigns · SMS · Email · App notifications · Customer journeys",
    useGreenBackdrop: true,
    previewTitle: "Campaign draft",
    previewHighlight: "Multichannel journeys",
    previewItems: [
      { label: "WhatsApp & SMS outreach", badge: "Campaign draft" },
      { label: "Email campaign journey", badge: "Scheduled" },
      { label: "App notification update", badge: "Configured" },
    ],
  },
  {
    id: "hticrm",
    pill: "HTICRM · Customer management",
    heading: "Keep customer information organised.",
    description:
      "Manage contacts, track leads and follow sales opportunities without switching between different tools.",
    footerNote:
      "Contact management · Lead management · Sales pipeline",
    useGreenBackdrop: false,
    previewTitle: "New lead",
    previewHighlight: "Sales pipeline",
    previewItems: [
      { label: "Inbound business contact", badge: "New lead" },
      { label: "Active sales opportunity", badge: "Follow-up required" },
      { label: "Shared contact record", badge: "Organised" },
    ],
  },
];

// Progressive sticky top offsets so each card stacks smoothly over the previous card
const STICKY_OFFSETS = [
  "lg:top-[104px]",
  "lg:top-[126px]",
  "lg:top-[148px]",
  "lg:top-[170px]",
  "lg:top-[192px]",
] as const;

function AnimatedPreviewWidget({
  card,
  cardIndex,
}: {
  card: FeatureStackCard;
  cardIndex: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const delayStart = setTimeout(() => {
      const iv = setInterval(() => {
        setActiveRow((prev) => (prev + 1) % card.previewItems.length);
      }, 1750);
      return () => clearInterval(iv);
    }, cardIndex * 320);

    return () => clearTimeout(delayStart);
  }, [card.previewItems.length, cardIndex, prefersReducedMotion]);

  const MiniIcon =
    card.id === "hrveda"
      ? FileText
      : card.id === "hticall"
      ? PhoneCall
      : card.id === "htichat"
      ? MessageCircle
      : card.id === "htiomni"
      ? GitBranch
      : Kanban;

  return (
    <motion.div
      animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
      transition={{
        duration: 4.5 + cardIndex * 0.4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative w-full overflow-hidden rounded-[22px] border border-white/90 bg-white/55 p-5 backdrop-blur-2xl transition-transform duration-300 group-hover:-translate-y-1.5"
      style={{
        boxShadow:
          "-16px 24px 44px rgba(0,0,0,0.1), inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -1px 2px rgba(255,255,255,0.35)",
      }}
    >
      {/* Subtle Apple Liquid Glass Specular Glint */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          animate={{ x: ["-60%", "360%"] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            repeatDelay: 2.5 + cardIndex * 0.4,
            ease: "easeInOut",
          }}
        />
      )}
      <div className="relative z-10 flex items-center justify-between border-b border-white/60 pb-3">
        <div className="flex items-center gap-2.5">
          <ProductIconV2 productId={card.id} size="sm" />
          <div>
            <span className="block text-[14px] font-semibold text-[#131225]">
              {card.previewTitle}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#4F46E5]">
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#635BFF]"
                  animate={{ scale: [1, 1.6, 1], opacity: [0.9, 0.35, 0.9] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              )}
              {card.previewHighlight}
            </span>
          </div>
        </div>

        {/* Bespoke Animated Micro-Visual per Product Card */}
        {card.id === "hticall" && !prefersReducedMotion ? (
          <div className="flex h-4 items-center gap-[2.5px]" aria-hidden="true">
            {[7, 13, 9, 14, 8].map((h, i) => (
              <motion.span
                key={i}
                className="w-[2px] rounded-full bg-[#635BFF]"
                style={{ height: `${h}px` }}
                animate={{ scaleY: [0.45, 1.15, 0.45] }}
                transition={{ duration: 0.75, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        ) : card.id === "htichat" && !prefersReducedMotion ? (
          <div className="flex items-center gap-1 rounded-full bg-[#E8E5FF] px-2 py-1" aria-hidden="true">
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="h-1.5 w-1.5 rounded-full bg-[#635BFF]"
                animate={{ y: [0, -2.5, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.85, repeat: Infinity, delay: d * 0.14 }}
              />
            ))}
          </div>
        ) : (
          <MiniIcon size={15} className="text-[#4F46E5]" />
        )}
      </div>

      {/* Animated Live Row Cycle across Apple frosted rows */}
      <div className="relative z-10 mt-4 space-y-2.5">
        {card.previewItems.map((it, idx) => {
          const isCurrent = activeRow === idx;
          return (
            <motion.div
              key={it.label}
              animate={{
                scale: isCurrent ? 1.015 : 1,
                borderColor: isCurrent
                  ? "rgba(255,255,255,0.98)"
                  : "rgba(255,255,255,0.72)",
                backgroundColor: isCurrent
                  ? "rgba(255,255,255,0.92)"
                  : "rgba(255,255,255,0.62)",
              }}
              transition={{ duration: 0.3, ease: AX_EASE }}
              className="flex items-center justify-between gap-2 rounded-[12px] border px-3 py-2.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
            >
              <div className="flex min-w-0 items-center gap-2">
                <motion.span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  animate={{
                    backgroundColor: isCurrent ? "#635BFF" : "#E4E4E7",
                    scale: isCurrent ? [1, 1.4, 1] : 1,
                  }}
                  transition={{ duration: 0.9, repeat: isCurrent ? Infinity : 0 }}
                />
                <span className="truncate text-[13px] font-medium text-[#131225]">
                  {it.label}
                </span>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-300 ${
                  isCurrent
                    ? "bg-[#635BFF] text-white"
                    : "bg-[#E8E5FF] text-[#4F46E5]"
                }`}
              >
                {it.badge}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export function CoreFeaturesAx() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="platform"
      className="overflow-x-clip bg-[#F8FAFC] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Sticky Left Intro Column — Clean without module pill list */}
          <div className="lg:col-span-5 lg:sticky lg:top-[116px]">
            <AxReveal direction="left" distance={56}>
              <AxStatusPill label="Our products" />

              <h2 className="mt-5 text-[34px] leading-[1.15] font-medium tracking-[-0.02em] text-[#131225] md:text-[48px] md:leading-[56px]">
                Five products. One connected platform.
              </h2>

              <p className="mt-4 max-w-[440px] text-[16px] leading-[25px] text-[#52525B]">
                Choose the tools your business needs. Each product works on its own and connects with the other HTI One products.
              </p>
            </AxReveal>
          </div>

          {/* Right Sticky-Stacking Larger Feature Cards (~58% of 1420px width) */}
          <div className="space-y-8 pb-6 lg:col-span-7">
            {FEATURE_CARDS.map((card, idx) => {
              const stickyTopClass = STICKY_OFFSETS[idx] ?? "lg:top-[116px]";

              return (
                <motion.article
                  key={card.id}
                  id={card.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0.001, y: 36 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={AX_VIEWPORT}
                  transition={{ duration: 0.75, ease: AX_EASE }}
                  style={{ zIndex: idx + 1 }}
                  className={`group grid min-h-[380px] grid-cols-1 overflow-hidden rounded-[24px] border-2 border-white bg-white p-6 shadow-[0_-10px_32px_-12px_rgba(23,23,23,0.08),0_16px_40px_-20px_rgba(23,23,23,0.12)] sm:grid-cols-12 sm:gap-6 sm:p-7 lg:sticky lg:min-h-[430px] lg:p-8 ${stickyTopClass}`}
                >
                  {/* Card Left Copy Pane */}
                  <div className="flex flex-col justify-between sm:col-span-6">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8FAFC] px-3.5 py-1.5 text-[13px] font-medium text-[#131225]">
                        <span className="relative flex h-2 w-2 items-center justify-center">
                          {!prefersReducedMotion && (
                            <motion.span
                              aria-hidden="true"
                              className="absolute h-2 w-2 rounded-full bg-[#635BFF]"
                              animate={{ scale: [1, 2.2], opacity: [0.45, 0] }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatDelay: 0.5,
                                ease: "easeOut",
                              }}
                            />
                          )}
                          <span className="relative h-2 w-2 rounded-full bg-[#635BFF]" />
                        </span>
                        {card.pill}
                      </span>

                      <h3 className="mt-5 text-[24px] leading-[1.28] font-medium tracking-[-0.03em] text-[#131225] md:text-[26px] md:leading-[33px]">
                        {card.heading}
                      </h3>

                      <p className="mt-3.5 text-[15px] leading-[22px] text-[#52525B]">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-[#E4E4E7] pt-4">
                      <span className="inline-flex items-start gap-2 text-[13px] leading-[18px] text-[#52525B]">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#16A34A]"
                        />
                        <span>{card.footerNote}</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Right Animated UI Preview (soft Indigo & Lavender gradient variations across all 5 cards) */}
                  <div
                    className="mt-6 flex min-h-[290px] items-center justify-center overflow-hidden rounded-[18px] p-5 sm:col-span-6 sm:mt-0 sm:min-h-[340px] sm:p-6"
                    style={{
                      background: [
                        "linear-gradient(145deg, #F5F3FF 0%, #C4B5FD 55%, #818CF8 100%)",
                        "linear-gradient(155deg, #F5F3FF 0%, #DDD6FE 50%, #635BFF 100%)",
                        "linear-gradient(135deg, #E8E5FF 0%, #C4B5FD 55%, #818CF8 100%)",
                        "linear-gradient(160deg, #F5F3FF 0%, #C4B5FD 48%, #4F46E5 100%)",
                        "linear-gradient(130deg, #F5F3FF 0%, #DDD6FE 58%, #818CF8 100%)",
                      ][idx % 5],
                    }}
                  >
                    <AnimatedPreviewWidget card={card} cardIndex={idx} />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
