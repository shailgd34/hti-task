"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useReducedMotion,
} from "framer-motion";
import {
  Clock,
  FileText,
  PhoneCall,
  MessageCircle,
  Kanban,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { ContainerV2, HtiOneMarkV2 } from "../v2/ui/PrimitivesV2";
import { AxStatusPill, AxReveal, AX_EASE, AX_VIEWPORT } from "./MotionAx";

const AGENT_CAPSULES = [
  {
    id: "resume-agent",
    title: "HRVeda — Recruitment & screening",
    activeColor: "#635BFF",
  },
  {
    id: "voice-agent",
    title: "HTICall — Voice screening agent",
    activeColor: "#4F46E5",
  },
  {
    id: "chat-agent",
    title: "HTIChat — WhatsApp inbox assistant",
    activeColor: "#635BFF",
  },
] as const;

const TIMELINE_EVENTS = [
  {
    id: "ev-1",
    app: "HRVeda",
    text: "Applications received · Resume screening",
    icon: FileText,
    color: "text-[#4F46E5]",
    bg: "bg-[#E8E5FF]",
  },
  {
    id: "ev-2",
    app: "HTICall",
    text: "Screening completed · Call completed",
    icon: PhoneCall,
    color: "text-[#131225]",
    bg: "bg-[#F5F5F7]",
  },
  {
    id: "ev-3",
    app: "HTIChat",
    text: "New conversation · Interview scheduled",
    icon: MessageCircle,
    color: "text-[#4F46E5]",
    bg: "bg-[#E8E5FF]",
  },
  {
    id: "ev-4",
    app: "HTICRM",
    text: "New lead · Follow-up required",
    icon: Kanban,
    color: "text-[#52525B]",
    bg: "bg-[#F5F5F7]",
  },
] as const;

const ORBIT_NODES = [
  {
    id: "gmail",
    label: "Gmail",
    angleDeg: -90,
    icon: (
      <svg width="26" height="20" viewBox="0 0 24 18" fill="none" aria-hidden="true">
        <path d="M1.6 18H5.5V8.7L0 4.6V16.4C0 17.3 0.7 18 1.6 18Z" fill="#4285F4" />
        <path d="M18.5 18H22.4C23.3 18 24 17.3 24 16.4V4.6L18.5 8.7V18Z" fill="#34A853" />
        <path d="M18.5 2V8.7L24 4.6V2.5C24 0.5 21.7 -0.6 20.1 0.6L18.5 2Z" fill="#FBBC04" />
        <path d="M5.5 8.7V2L12 6.8L18.5 2V8.7L12 13.5L5.5 8.7Z" fill="#EA4335" />
        <path d="M0 2.5V4.6L5.5 8.7V2L3.9 0.6C2.3 -0.6 0 0.5 0 2.5Z" fill="#C5221F" />
      </svg>
    ),
  },
  {
    id: "notion",
    label: "Notion",
    angleDeg: -18,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4.5 4.1L15.4 3.3C16.2 3.2 16.7 3.4 17.3 3.9L19.8 5.7C20.2 6 20.4 6.4 20.4 7V19.2C20.4 20.1 19.8 20.7 18.8 20.8L7.1 21.5C6.3 21.5 5.9 21.2 5.4 20.6L3.8 18.5C3.4 17.9 3.2 17.5 3.2 16.7V5.4C3.2 4.6 3.7 4.2 4.5 4.1Z"
          fill="#FFFFFF"
          stroke="#171717"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9.1 17.4V9.8L14.9 17.2H16.6V8.4H14.8V14.7L9.8 8.3H7.4V17.4H9.1Z"
          fill="#171717"
        />
      </svg>
    ),
  },
  {
    id: "hubspot",
    label: "HubSpot",
    angleDeg: 54,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="14.2" cy="12.5" r="3.2" stroke="#FF7A59" strokeWidth="2.3" />
        <circle cx="14.2" cy="4.4" r="1.5" fill="#FF7A59" />
        <line x1="14.2" y1="5.9" x2="14.2" y2="9.3" stroke="#FF7A59" strokeWidth="2" />
        <circle cx="6.2" cy="8.2" r="1.7" fill="#FF7A59" />
        <line x1="7.7" y1="9.1" x2="11.3" y2="11" stroke="#FF7A59" strokeWidth="2" />
        <circle cx="9.2" cy="18.5" r="1.6" fill="#FF7A59" />
        <line x1="10.4" y1="17.3" x2="12.2" y2="15" stroke="#FF7A59" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "zendesk",
    label: "Zendesk",
    angleDeg: 126,
    icon: (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M2 2H11L2 13V2Z" fill="#17494D" />
        <path d="M11 18C11 15.5 9 13.5 6.5 13.5C4 13.5 2 15.5 2 18H11Z" fill="#17494D" />
        <path d="M13 2C13 4.5 15 6.5 17.5 6.5C20 6.5 22 4.5 22 2H13Z" fill="#17494D" />
        <path d="M22 18H13L22 7V18Z" fill="#17494D" />
      </svg>
    ),
  },
  {
    id: "slack",
    label: "Slack",
    angleDeg: 198,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5.5 14.8a2 2 0 1 1-2-2h2v2Zm1 0a2 2 0 0 1 4 0v5a2 2 0 1 1-4 0v-5Z" fill="#E01E5A" />
        <path d="M8.5 5.5a2 2 0 1 1 2-2v2h-2Zm0 1a2 2 0 0 1 0 4h-5a2 2 0 1 1 0-4h5Z" fill="#36C5F0" />
        <path d="M18.5 8.5a2 2 0 1 1 2 2h-2v-2Zm-1 0a2 2 0 0 1-4 0v-5a2 2 0 1 1 4 0v5Z" fill="#2EB67D" />
        <path d="M15.5 18.5a2 2 0 1 1-2 2v-2h2Zm0-1a2 2 0 0 1 0-4h5a2 2 0 1 1 0 4h-5Z" fill="#ECB22E" />
      </svg>
    ),
  },
] as const;

export function HowItWorksAx() {
  const prefersReducedMotion = useReducedMotion();
  const [activeAgent, setActiveAgent] = useState(0);
  const [activeTimeline, setActiveTimeline] = useState(0);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useAnimationFrame((timeMs) => {
    if (prefersReducedMotion) return;
    const radius = 104;
    const angularSpeed = (Math.PI * 2) / 26000; // 26s smooth revolution
    const deltaRad = timeMs * angularSpeed;

    ORBIT_NODES.forEach((node, idx) => {
      const el = tileRefs.current[idx];
      if (!el) return;
      const rad = (node.angleDeg * Math.PI) / 180 + deltaRad;
      const x = Math.cos(rad) * radius;
      const y = Math.sin(rad) * radius;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%)`;
    });
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const t1 = setInterval(() => {
      setActiveAgent((p) => (p + 1) % AGENT_CAPSULES.length);
    }, 2200);
    const t2 = setInterval(() => {
      setActiveTimeline((p) => (p + 1) % TIMELINE_EVENTS.length);
    }, 1800);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="how-it-works"
      className="overflow-x-clip bg-[#F8FAFC] py-20 md:py-28 lg:py-32"
    >
      <ContainerV2>
        {/* Centered Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <AxReveal direction="up" distance={34}>
            <AxStatusPill label="Getting started" />
          </AxReveal>

          <AxReveal direction="up" distance={38} delay={0.07}>
            <h2 className="mt-5 text-[34px] leading-[1.15] font-medium tracking-[-0.02em] text-[#131225] md:text-[48px] md:leading-[56px]">
              Get started in three simple steps.
            </h2>
          </AxReveal>

          <AxReveal direction="up" distance={26} delay={0.14}>
            <p className="mx-auto mt-4 max-w-[540px] text-[16px] leading-[24px] text-[#52525B]">
              Start with the tools your business needs and add more as your team grows.
            </p>
          </AxReveal>
        </div>

        {/* 3-Column Editorial Step Cards matching media_1797102275544_a544d332 */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {/* STEP 01: Connect your tools */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={AX_VIEWPORT}
            transition={{ duration: 0.8, ease: AX_EASE }}
            className="flex flex-col"
          >
            <div
              className="relative flex h-[380px] md:h-[420px] items-center justify-center overflow-hidden rounded-[22px] border border-[#E4E4E7] bg-white p-6 shadow-[0_2px_12px_rgba(19,18,37,0.03)]"
              style={{
                backgroundImage:
                  "radial-gradient(#E5E7EB 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            >
              {/* Soft inner vignette fading the dot-grid smoothly to white */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at center, transparent 28%, rgba(255,255,255,0.92) 76%)",
                }}
              />

              {/* Central HTI One Dark Hub Node + Upright Circular Orbiting Brand Tiles */}
              <div className="relative z-10 flex h-[280px] w-[280px] items-center justify-center">
                {/* Subtle Orbital Guide Ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[32px] rounded-full border border-dashed border-[#E2E8F0]"
                />

                {/* Center Hub Tile (stationary Anchor) */}
                <div className="relative z-20 flex h-[64px] w-[64px] items-center justify-center rounded-[18px] bg-[#111111] shadow-[0_16px_32px_-8px_rgba(19,18,37,0.35)] ring-4 ring-white">
                  <HtiOneMarkV2 theme="dark" size={34} />
                </div>

                {/* Circular Orbit Tiles (Translate3d only — 100% locked upright, zero tile tilt) */}
                {ORBIT_NODES.map((node, idx) => {
                  const rad = (node.angleDeg * Math.PI) / 180;
                  const radius = 104;
                  const x = Math.cos(rad) * radius;
                  const y = Math.sin(rad) * radius;

                  return (
                    <div
                      key={node.id}
                      ref={(el) => {
                        tileRefs.current[idx] = el;
                      }}
                      style={{
                        left: "50%",
                        top: "50%",
                        transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%)`,
                      }}
                      className="absolute z-10 flex h-[58px] w-[58px] items-center justify-center rounded-[16px] border border-[#E4E4E7] bg-white shadow-[0_12px_26px_-8px_rgba(0,0,0,0.1)] will-change-transform"
                    >
                      {node.icon}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 px-1">
              <h3 className="text-[20px] leading-[28px] font-medium tracking-[-0.02em] text-[#131225]">
                01. Create your account.
              </h3>
              <p className="mt-2 text-[14px] leading-[21px] text-[#52525B]">
                Get started with HTI One using a single account.
              </p>
            </div>
          </motion.div>

          {/* STEP 02: Configure AI agents & routing */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={AX_VIEWPORT}
            transition={{ duration: 0.8, delay: 0.08, ease: AX_EASE }}
            className="flex flex-col"
          >
            <div
              className="relative flex h-[380px] md:h-[420px] flex-col justify-center overflow-hidden rounded-[22px] border border-[#E4E4E7] bg-white pl-6 pt-6 pb-6 pr-0 shadow-[0_2px_12px_rgba(19,18,37,0.03)]"
              style={{
                backgroundImage:
                  "radial-gradient(#E5E7EB 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.94) 95%)",
                }}
              />

              {/* Stacked Pill Capsules Bleed Right matching media_1797102275544_a544d332 */}
              <div className="relative z-10 space-y-2.5 translate-x-4">
                {AGENT_CAPSULES.map((agent, idx) => {
                  const isActive = activeAgent === idx;
                  return (
                    <motion.div
                      key={agent.id}
                      animate={{
                        x: isActive ? -6 : 0,
                        borderColor: isActive ? "#635BFF" : "#E4E4E7",
                      }}
                      transition={{ duration: 0.35, ease: AX_EASE }}
                      className="flex items-center gap-3 rounded-l-full border border-r-0 bg-white py-2.5 pl-3 pr-6 shadow-[0_6px_16px_-6px_rgba(0,0,0,0.06)]"
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isActive
                            ? "bg-[#635BFF] text-white"
                            : "bg-[#A1A1AA] text-white"
                        }`}
                      >
                        <Sparkles size={13} />
                      </span>
                      <span
                        className={`truncate text-[13px] font-medium transition-colors ${
                          isActive ? "text-[#131225]" : "text-[#71717A]"
                        }`}
                      >
                        {agent.title}
                      </span>
                    </motion.div>
                  );
                })}

                {/* Muted Hint Skeleton Capsules below matching reference rhythm */}
                {[0.55, 0.35].map((op, i) => (
                  <div
                    key={i}
                    aria-hidden="true"
                    style={{ opacity: op }}
                    className="flex items-center gap-3 rounded-l-full border border-r-0 border-[#E4E4E7] bg-white/90 py-2.5 pl-3 pr-6"
                  >
                    <span className="h-7 w-7 shrink-0 rounded-full bg-[#E5E7EB]" />
                    <span className="h-2.5 w-36 rounded-full bg-[#F3F4F6]" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 px-1">
              <h3 className="text-[20px] leading-[28px] font-medium tracking-[-0.02em] text-[#131225]">
                02. Choose your products.
              </h3>
              <p className="mt-2 text-[14px] leading-[21px] text-[#52525B]">
                Select the tools that match your team&apos;s needs.
              </p>
            </div>
          </motion.div>

          {/* STEP 03: Run, monitor, improve */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={AX_VIEWPORT}
            transition={{ duration: 0.8, delay: 0.16, ease: AX_EASE }}
            className="flex flex-col"
          >
            <div
              className="relative flex h-[380px] md:h-[420px] items-end justify-end overflow-hidden rounded-[22px] border border-[#E4E4E7] bg-white pl-6 pt-10 pr-0 pb-0 shadow-[0_2px_12px_rgba(19,18,37,0.03)]"
              style={{
                backgroundImage:
                  "radial-gradient(#E5E7EB 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            >
              {/* Framed Timeline Activity Card Bleed Right/Bottom */}
              <div className="relative z-10 h-[338px] md:h-[364px] w-full rounded-tl-[18px] border-t border-l border-[#E4E4E7] bg-white p-6 shadow-[-8px_-8px_24px_rgba(19,18,37,0.03)]">
                <div className="flex items-center gap-3 border-b border-[#E4E4E7] pb-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#E8E5FF] text-[#4F46E5]">
                    <Clock size={15} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[#131225]">
                      Your daily workflow
                    </div>
                    <div className="truncate text-[11px] text-[#52525B]">
                      Illustrative workspace timeline
                    </div>
                  </div>
                </div>

                {/* Vertical Timeline Events with Cycling Active Focus */}
                <div className="relative mt-4 space-y-3.5 pl-1">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2 left-[14px] top-2 w-px bg-[#E4E4E7]"
                  />

                  {TIMELINE_EVENTS.map((ev, idx) => {
                    const Icon = ev.icon;
                    const isCurrent = activeTimeline === idx;
                    return (
                      <motion.div
                        key={ev.id}
                        animate={{
                          opacity: isCurrent ? 1 : 0.62,
                          x: isCurrent ? 2 : 0,
                        }}
                        transition={{ duration: 0.3, ease: AX_EASE }}
                        className="relative flex items-center gap-3"
                      >
                        <span
                          className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] ${ev.bg} ${ev.color} ring-2 ring-white`}
                        >
                          <Icon size={12} />
                        </span>
                        <span className="truncate text-[12px] font-medium text-[#131225]">
                          {ev.text}
                        </span>
                        {isCurrent && (
                          <CheckCircle2
                            size={13}
                            className="ml-auto shrink-0 text-[#16A34A]"
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 px-1">
              <h3 className="text-[20px] leading-[28px] font-medium tracking-[-0.02em] text-[#131225]">
                03. Start working together.
              </h3>
              <p className="mt-2 text-[14px] leading-[21px] text-[#52525B]">
                Manage your selected products from one connected workspace.
              </p>
            </div>
          </motion.div>
        </div>
      </ContainerV2>
    </section>
  );
}
