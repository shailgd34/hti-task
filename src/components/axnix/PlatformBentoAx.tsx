"use client";

import React, { useState } from "react";
import { Lottie } from "lottie-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FileText,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  Play,
  RotateCcw,
} from "lucide-react";
import { ContainerV2 } from "../v2/ui/PrimitivesV2";
import { AxStatusPill, AxReveal } from "./MotionAx";
import aiOrbData from "../../../public/assets/animations/ai-orb.json";

const WORKFLOW_NODES = [
  {
    step: "1",
    label: "Application received — A candidate applies for a job through HRVeda.",
  },
  {
    step: "2",
    label: "Resume screened — AI helps review the candidate's resume against job requirements.",
  },
  {
    step: "3",
    label: "Screening call — HTICall uses an AI voice agent for an initial screening call.",
  },
  {
    step: "4",
    label: "Interview invitation — Candidate receives an interview invitation through WhatsApp.",
  },
] as const;

export function PlatformBentoAx() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedDay, setSelectedDay] = useState(2);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="workflow"
      className="overflow-x-clip bg-[#FAFAFA] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        {/* Centered Header Matching Axnix Marketing Power Staggered Reveal */}
        <div className="mx-auto max-w-[700px] text-center">
          <AxReveal direction="up" distance={40}>
            <AxStatusPill label="Connected workflows" />
          </AxReveal>

          <AxReveal direction="up" distance={44} delay={0.07}>
            <h2 className="mt-5 text-[34px] leading-[1.15] font-medium tracking-[-0.02em] text-[#111111] md:text-[48px] md:leading-[57.6px]">
              From job application to interview.
            </h2>
          </AxReveal>

          <AxReveal direction="up" distance={28} delay={0.14}>
            <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-[24px] text-[#525252]">
              See how HTI One connects recruitment, AI screening, business calls and interview communication in one workflow.
            </p>
          </AxReveal>
        </div>

        {/* Row 1: Three Clean White Bento Cards matching Axnix horizontal convergence */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Stacked Capability List (slides inward from left) */}
          <AxReveal
            direction="left"
            distance={48}
            className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E5] bg-white p-6"
          >
            <div className="space-y-2.5 rounded-[16px] border border-[#E5E5E5] bg-[#FAFAFA] p-4">
              {[
                { icon: FileText, text: "Applications received & screened" },
                { icon: PhoneCall, text: "Screening call via HTICall" },
                { icon: MessageCircle, text: "New conversation in HTIChat" },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.text}
                    className="flex items-center gap-3 rounded-[10px] border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#111111] transition-transform duration-200 hover:translate-x-0.5"
                  >
                    <Icon size={15} className="shrink-0 text-[#C2410C]" />
                    <span className="truncate">{row.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <h3 className="text-[22px] leading-[28px] font-medium tracking-[-0.02em] text-[#111111]">
                Helpful AI support
              </h3>
              <p className="mt-2 text-[14px] leading-[20px] text-[#525252]">
                Assist with repetitive resume screening, initial calls and common replies.
              </p>
            </div>
          </AxReveal>

          {/* Card 2: HTI One Assistant Center Card powered by Lottie AI Neural Orb */}
          <AxReveal
            direction="up"
            distance={38}
            delay={0.08}
            className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E5] bg-white p-6"
          >
            <div className="flex min-h-[192px] flex-col items-center justify-center rounded-[16px] border border-[#E5E5E5] bg-[#FAFAFA] p-5 text-center">
              <div className="relative flex h-[88px] w-[88px] items-center justify-center">
                {prefersReducedMotion ? (
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD1B3] to-[#C2410C] shadow-[0_6px_20px_rgba(255,107,53,0.28)]">
                    <span className="h-4 w-4 rounded-full bg-white" />
                  </span>
                ) : (
                  <Lottie
                    src={aiOrbData}
                    autoplay
                    loop
                    aria-hidden="true"
                    className="h-[92px] w-[92px]"
                  />
                )}
              </div>
              <p className="mt-2 text-[15px] font-medium text-[#111111]">
                One Workspace Ready
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-[#C2410C]">
                How can HTI One assist your team today?
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-[22px] leading-[28px] font-medium tracking-[-0.02em] text-[#111111]">
                Connected progression
              </h3>
              <p className="mt-2 text-[14px] leading-[20px] text-[#525252]">
                Move applications cleanly from resume screening to voice calls and WhatsApp invites.
              </p>
            </div>
          </AxReveal>

          {/* Card 3: Weekly Scheduling Card (slides inward from right + spring pill) */}
          <AxReveal
            direction="right"
            distance={48}
            className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E5] bg-white p-6"
          >
            <div className="rounded-[16px] border border-[#E5E5E5] bg-[#FAFAFA] p-4">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-[#111111]">
                  Interview schedule
                </span>
                <span className="rounded-full border border-[#E5E5E5] bg-white px-2.5 py-0.5 text-[11px] text-[#525252]">
                  Active
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-1">
                {["M", "T", "W", "T", "F", "S"].map((day, idx) => {
                  const isActive = selectedDay === idx;
                  return (
                    <button
                      key={`${day}-${idx}`}
                      type="button"
                      onClick={() => setSelectedDay(idx)}
                      className={`relative flex h-9 w-9 items-center justify-center rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "border border-[#E5E5E5] bg-white text-[#525252] hover:text-[#111111]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="ax-bento-day-highlight"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#FF6B35]"
                        />
                      )}
                      <span className="relative z-10">{day}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <span className="rounded-full border border-[#E5E5E5] bg-white py-1.5 text-center text-[12px] font-medium text-[#525252]">
                  Resume screening
                </span>
                <span className="rounded-full bg-[#FF6B35] py-1.5 text-center text-[12px] font-semibold text-white">
                  Interview scheduled
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[22px] leading-[28px] font-medium tracking-[-0.02em] text-[#111111]">
                Follow-up tracking
              </h3>
              <p className="mt-2 text-[14px] leading-[20px] text-[#525252]">
                Keep interview invitations and customer follow-ups organised in one workspace.
              </p>
            </div>
          </AxReveal>
        </div>

        {/* Row 2: Asymmetric 7/5 Split Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 4-Step Connected Recruitment Workflow */}
          <AxReveal
            direction="up"
            distance={44}
            className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E5] bg-white p-6 md:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-[#111111]">
                  From application to interview
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStep((p) => (p + 1) % WORKFLOW_NODES.length)
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[#262626] cursor-pointer"
                  >
                    <Play size={11} /> Next step
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStep(0)}
                    aria-label="Reset workflow step"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FAFAFA] text-[#525252] transition-colors hover:text-[#111111] cursor-pointer"
                  >
                    <RotateCcw size={12} />
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {WORKFLOW_NODES.map((wf, idx) => {
                  const isCurrent = activeStep === idx;
                  return (
                    <button
                      key={wf.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`relative flex w-full items-center justify-between gap-3 rounded-[12px] border px-4 py-3 text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? "border-[#FF6B35] bg-[#FFF5ED]"
                          : "border-[#E5E5E5] bg-[#FAFAFA] hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${
                            isCurrent
                              ? "bg-[#FF6B35] text-white"
                              : "border border-[#E5E5E5] bg-white text-[#525252]"
                          }`}
                        >
                          {wf.step}
                        </span>
                        <span className="text-[13px] font-medium text-[#111111]">
                          {wf.label}
                        </span>
                      </div>
                      {isCurrent && (
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-[#FF6B35]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[22px] leading-[28px] font-medium tracking-[-0.02em] text-[#111111]">
                Less repetitive work. More time for your team.
              </h3>
              <p className="mt-1.5 text-[14px] leading-[20px] text-[#525252]">
                Move from job application to screening call and WhatsApp invitation without switching apps.
              </p>
            </div>
          </AxReveal>

          {/* Right Card: Unified Admin Console */}
          <AxReveal
            direction="up"
            distance={44}
            delay={0.1}
            className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E5] bg-white p-6 md:p-8 lg:col-span-5"
          >
            <div id="workspace">
              <h3 className="text-[22px] leading-[28px] font-medium tracking-[-0.02em] text-[#111111]">
                One login. Shared admin.
              </h3>
              <p className="mt-1.5 text-[14px] leading-[20px] text-[#525252]">
                Manage access across HRVeda, HTICall, HTIChat, HTIOmni and HTICRM from a single console.
              </p>

              <div className="mt-6 space-y-2.5 rounded-[16px] border border-[#E5E5E5] bg-[#FAFAFA] p-4">
                {[
                  { name: "HRVeda", role: "Hiring & screening" },
                  { name: "HTICall", role: "Calling & recordings" },
                  { name: "HTIChat", role: "WhatsApp & web inbox" },
                  { name: "HTIOmni & HTICRM", role: "Campaigns & pipeline" },
                ].map((mod) => (
                  <div
                    key={mod.name}
                    className="flex items-center justify-between rounded-[10px] border border-[#E5E5E5] bg-white px-3.5 py-2 text-[13px] transition-colors hover:border-[#FFD1B3]"
                  >
                    <span className="font-semibold text-[#111111]">
                      {mod.name}
                    </span>
                    <span className="text-[12px] font-medium text-[#C2410C]">
                      {mod.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-[12px] text-[#525252]">
              One login and one admin console across all five products.
            </p>
          </AxReveal>
        </div>
      </ContainerV2>
    </section>
  );
}
