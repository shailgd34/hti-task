"use client";

import React, { useState, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import {
  FileText,
  Sparkles,
  PhoneCall,
  MessageCircle,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { ContainerV2, SectionHeaderV2, ProductIconV2 } from "./ui/PrimitivesV2";
import type { ProductIdV2 } from "@/lib/tokens-v2";

interface WorkflowStep {
  num: string;
  title: string;
  product: string;
  productId: ProductIdV2;
  description: string;
  cardHeader: string;
  cardDetail: string;
  badgeText: string;
  accentColor: string;
  icon: typeof FileText;
}

const STEPS: readonly WorkflowStep[] = [
  {
    num: "01",
    title: "Application received",
    product: "HRVeda",
    productId: "hrveda",
    description: "A candidate submits an application through HRVeda.",
    cardHeader: "Divya Nair · Accounts Lead",
    cardDetail: "Attached: Divya_Nair_Resume.pdf · Applied via careers portal",
    badgeText: "New application",
    accentColor: "#FF355E",
    icon: FileText,
  },
  {
    num: "02",
    title: "Resume screened",
    product: "HRVeda",
    productId: "hrveda",
    description: "AI assists in reviewing the candidate's resume.",
    cardHeader: "Skills & Role Alignment",
    cardDetail: "Matched: Tally Prime, GST Compliance, 5 yrs experience",
    badgeText: "Ready for call",
    accentColor: "#FF869E",
    icon: Sparkles,
  },
  {
    num: "03",
    title: "Screening call",
    product: "HTICall",
    productId: "hticall",
    description: "HTICall performs an initial AI screening call.",
    cardHeader: "Voice Call · 01:58 recorded",
    cardDetail: "Confirmed notice period and Pune office availability.",
    badgeText: "Call completed",
    accentColor: "#07A2AD",
    icon: PhoneCall,
  },
  {
    num: "04",
    title: "Interview invitation",
    product: "HTIChat",
    productId: "htichat",
    description: "An interview invitation is sent through WhatsApp using HTIChat.",
    cardHeader: "WhatsApp · Slot Confirmed",
    cardDetail: "“Thank you! I confirm Thursday 11:00 AM for the interview.”",
    badgeText: "Invite confirmed",
    accentColor: "#6BD4B1",
    icon: MessageCircle,
  },
];

export function ConnectedWorkflowSectionV2() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeStep >= STEPS.length - 1) {
      setActiveStep(0);
    }
    setIsPlaying(true);
  };

  const handleReplay = () => {
    setActiveStep(0);
    setIsPlaying(true);
  };

  return (
    <section
      id="workflow"
      className="border-b border-[#E9E9EC] bg-[#1A1A31] py-16 text-white md:py-24 lg:py-28"
    >
      <ContainerV2>
        {/* Header Row + Playback Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeaderV2
            dark
            eyebrow="CONNECTED INTELLIGENCE"
            heading="Let your tools work together."
            description="HTI One connects everyday business activities so your team can spend less time repeating the same tasks across different applications."
          />

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#C60F35] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#A80D2D] cursor-pointer"
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>
                {isPlaying
                  ? "Pause workflow"
                  : activeStep === STEPS.length - 1
                  ? "Replay workflow"
                  : "Play workflow"}
              </span>
            </button>
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Reset and replay workflow"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-white/20 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-[#E3E3EF] transition-colors hover:bg-white/10 cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Restart</span>
            </button>
          </div>
        </div>

        {/* 4-Step Connected Pipeline (Desktop Horizontal / Mobile Vertical Timeline) */}
        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-4">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isCurrent = idx === activeStep;
            const isDone = idx < activeStep;
            const isHighlighted = isCurrent || isDone;

            return (
              <div key={step.num} className="relative flex flex-col">
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep(idx);
                  }}
                  className={`flex h-full flex-col justify-between rounded-[18px] border p-5 text-left transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "border-[#FF5D7E] bg-white/[0.11] shadow-[0_8px_28px_rgba(0,0,0,0.28)]"
                      : isDone
                      ? "border-[#D2D9F9]/40 bg-white/[0.06]"
                      : "border-white/15 bg-white/[0.03] hover:border-white/30"
                  }`}
                >
                  <div>
                    {/* Top Step Metadata */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[12px] font-bold tracking-wider ${
                          isCurrent ? "text-[#FFD7DF]" : "text-[#D2D9F9]"
                        }`}
                      >
                        STEP {step.num}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <ProductIconV2 productId={step.productId} size="sm" />
                        <span className="text-[12px] font-semibold text-[#E3E3EF]">
                          {step.product}
                        </span>
                      </div>
                    </div>

                    <h3 className="v2-h5 mt-4 text-white">{step.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-[20px] text-[#E3E3EF]/85">
                      {step.description}
                    </p>

                    {/* Realistic Interface Fragment inside Step */}
                    <div className="mt-5 rounded-[12px] border border-white/12 bg-[#121226] p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white">
                          <Icon size={13} style={{ color: step.accentColor }} />
                          {step.cardHeader}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12px] leading-[17px] text-[#E3E3EF]/80">
                        {step.cardDetail}
                      </p>

                      {step.num === "03" && (
                        <div className="mt-2.5 flex h-5 items-center gap-1">
                          {[35, 70, 50, 90, 60, 80, 45, 70, 55, 65, 40].map(
                            (h, bIdx) => (
                              <span
                                key={bIdx}
                                className="flex-1 rounded-full bg-[#6AC7CE]"
                                style={{ height: `${h}%` }}
                              />
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Step Completion Footer */}
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-0.5 text-[11px] font-semibold ${
                        isHighlighted
                          ? "bg-[#D7F7EC]/15 text-[#99EED2]"
                          : "bg-white/10 text-[#E3E3EF]"
                      }`}
                    >
                      <CheckCircle2 size={11} />
                      {step.badgeText}
                    </span>

                    {idx < STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-white/50 lg:hidden"
                      >
                        <ArrowDown size={14} />
                      </span>
                    )}
                    {idx < STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden text-white/50 lg:inline-block"
                      >
                        <ArrowRight size={14} />
                      </span>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Progress & Illustrative Note */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-[13px] text-[#E3E3EF]">
          <p>
            From application to interview invitation without copying candidate records across separate tools.
          </p>
          <span className="rounded-[6px] border border-white/15 bg-white/5 px-3 py-1 text-[12px] text-[#D2D9F9]">
            Illustrative example workflow · Click any step to inspect
          </span>
        </div>
      </ContainerV2>
    </section>
  );
}
