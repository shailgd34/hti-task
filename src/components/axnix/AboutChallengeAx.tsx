"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ContainerV2 } from "../v2/ui/PrimitivesV2";
import { AxStatusPill, AxReveal, AxCounter, AX_EASE, AX_VIEWPORT } from "./MotionAx";

interface DailyStage {
  label: string;
  app: string;
  task: string;
  x: number;
  y: number;
}

const DAILY_STAGES: readonly DailyStage[] = [
  {
    label: "Resume screening",
    app: "HRVeda",
    task: "Applications received & screened",
    x: 42,
    y: 96,
  },
  {
    label: "AI calling",
    app: "HTICall",
    task: "AI screening call completed",
    x: 136,
    y: 76,
  },
  {
    label: "Messages",
    app: "HTIChat",
    task: "New conversation & interview invite",
    x: 230,
    y: 48,
  },
  {
    label: "Campaigns",
    app: "HTIOmni",
    task: "Campaign draft scheduled",
    x: 324,
    y: 78,
  },
  {
    label: "Sales pipeline",
    app: "HTICRM",
    task: "New lead & follow-up required",
    x: 418,
    y: 52,
  },
];

export function AboutChallengeAx() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % DAILY_STAGES.length);
    }, 2200);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  const currentStage = DAILY_STAGES[activeIdx];

  return (
    <section
      id="about"
      className="overflow-x-clip bg-[#FAFAFA] py-16 md:py-24"
    >
      <ContainerV2>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Slides in from Left matching Axnix Left Content */}
          <AxReveal direction="left" distance={56} className="lg:col-span-6">
            <AxStatusPill label="Why HTI One" />

            <h2 className="mt-5 text-[34px] leading-[1.15] font-medium tracking-[-0.02em] text-[#111111] md:text-[48px] md:leading-[57.6px]">
              All your business tools in one place.
            </h2>

            <p className="mt-4 max-w-[520px] text-[16px] leading-[24px] text-[#525252]">
              Stop switching between different apps to manage hiring, calls and customer conversations. HTI One brings everything together, so your team can spend less time on manual tasks and focus on their work.
            </p>

            {/* 3 Clean Metrics Matching HTI One Platform Structure */}
            <div className="mt-9 grid grid-cols-3 gap-5 border-t border-[#E5E5E5] pt-7">
              <div>
                <p className="text-[34px] leading-[1.1] font-medium tracking-[-0.03em] text-[#111111] md:text-[44px]">
                  <AxCounter target={5} />
                </p>
                <p className="mt-1.5 text-[13px] leading-[18px] text-[#525252] md:text-[14px]">
                  Connected products
                </p>
              </div>
              <div>
                <p className="text-[34px] leading-[1.1] font-medium tracking-[-0.03em] text-[#111111] md:text-[44px]">
                  <AxCounter target={1} duration={0.6} />
                </p>
                <p className="mt-1.5 text-[13px] leading-[18px] text-[#525252] md:text-[14px]">
                  Shared workspace
                </p>
              </div>
              <div>
                <p className="text-[34px] leading-[1.1] font-medium tracking-[-0.03em] text-[#111111] md:text-[44px]">
                  <AxCounter target={1} duration={0.8} />
                </p>
                <p className="mt-1.5 text-[13px] leading-[18px] text-[#525252] md:text-[14px]">
                  Login for all products
                </p>
              </div>
            </div>
          </AxReveal>

          {/* Right Card: Sweeping Live Animated Daily Workflow Wave matching Axnix Reference */}
          <AxReveal direction="right" distance={56} className="lg:col-span-6">
            <div className="rounded-[20px] border border-[#E5E5E5] bg-white p-6 md:p-8 shadow-[0_2px_10px_rgba(17,17,17,0.03)]">
              <div className="overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-[#FAFAFA] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="block text-[13px] font-semibold text-[#111111]">
                      {currentStage.app} · {currentStage.task}
                    </span>
                    <span className="text-[11px] text-[#525252]">
                      Your daily workflow (illustrative)
                    </span>
                  </div>
                  <span className="rounded-full bg-[#FF6B35] px-3 py-1 text-[12px] font-semibold text-white shadow-[0_2px_8px_rgba(255,107,53,0.28)]">
                    Less manual work
                  </span>
                </div>

                {/* Animated Indigo SVG Curve with Gliding Crosshair & Glowing Signal Trail */}
                <div className="relative mt-4 h-[170px] w-full overflow-hidden">
                  <svg
                    viewBox="0 0 460 160"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="axAboutWaveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF9F68" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#FF9F68" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Soft indigo area gradient under the smooth daily curve */}
                    <motion.path
                      d="M0 105 C 35 102, 55 96, 85 90 C 115 84, 130 74, 160 72 C 190 70, 205 46, 230 48 C 260 50, 290 82, 324 78 C 360 74, 390 56, 460 44 L 460 160 L 0 160 Z"
                      fill="url(#axAboutWaveFill)"
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={AX_VIEWPORT}
                      transition={{ duration: 0.85, ease: AX_EASE }}
                    />

                    {/* Base path line */}
                    <path
                      d="M0 105 C 35 102, 55 96, 85 90 C 115 84, 130 74, 160 72 C 190 70, 205 46, 230 48 C 260 50, 290 82, 324 78 C 360 74, 390 56, 460 44"
                      stroke="#FFD1B3"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Continuous Animated Active Indigo Path Trace */}
                    {!prefersReducedMotion && (
                      <motion.path
                        d="M0 105 C 35 102, 55 96, 85 90 C 115 84, 130 74, 160 72 C 190 70, 205 46, 230 48 C 260 50, 290 82, 324 78 C 360 74, 390 56, 460 44"
                        stroke="#C2410C"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeDasharray="110 420"
                        animate={{ strokeDashoffset: [110, -420] }}
                        transition={{
                          duration: 4.5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    )}

                    {/* Smoothly Gliding Vertical Crosshair */}
                    <motion.g
                      animate={{ x: currentStage.x - 230 }}
                      transition={{ type: "spring", stiffness: 210, damping: 24 }}
                    >
                      <line
                        x1="230"
                        y1="14"
                        x2="230"
                        y2="148"
                        stroke="#FF6B35"
                        strokeWidth="1.4"
                      />
                    </motion.g>

                    {/* Active Stage Node Dot + Halo */}
                    <motion.circle
                      cx={currentStage.x}
                      cy={currentStage.y}
                      r="11"
                      fill="#FF6B35"
                      animate={
                        prefersReducedMotion
                          ? { opacity: 0.25 }
                          : {
                              cx: currentStage.x,
                              cy: currentStage.y,
                              scale: [1, 1.4, 1],
                              opacity: [0.35, 0.12, 0.35],
                            }
                      }
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.circle
                      cx={currentStage.x}
                      cy={currentStage.y}
                      r="5.5"
                      fill="#FF6B35"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      animate={{ cx: currentStage.x, cy: currentStage.y }}
                      transition={{ type: "spring", stiffness: 210, damping: 24 }}
                    />
                  </svg>
                </div>

                {/* Clickable Stage Axis Labels synced with Gliding Indicator */}
                <div className="mt-2 grid grid-cols-5 border-t border-[#E5E5E5] pt-3 text-center">
                  {DAILY_STAGES.map((stage, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={stage.label}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`min-h-[28px] rounded-[6px] text-[11px] transition-colors cursor-pointer ${
                          isActive
                            ? "font-semibold text-[#C2410C]"
                            : "font-medium text-[#525252] hover:text-[#111111]"
                        }`}
                      >
                        {stage.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#525252]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
                  <CheckCircle2 size={15} className="text-[#16A34A]" />
                  Less switching between apps.
                </span>
                <span>For small and growing businesses.</span>
              </div>
            </div>
          </AxReveal>
        </div>
      </ContainerV2>
    </section>
  );
}
