"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link2, PhoneCall, Kanban } from "lucide-react";
import { ContainerV2 } from "../v2/ui/PrimitivesV2";
import { AxReveal } from "./MotionAx";

interface ChannelTile {
  id: string;
  label: string;
  node: React.ReactNode;
}

const CHANNEL_TILES: readonly ChannelTile[] = [
  {
    id: "gmail",
    label: "Gmail",
    node: (
      <svg width="28" height="22" viewBox="0 0 24 18" fill="none" aria-hidden="true">
        <path d="M1.6 18H5.5V8.7L0 4.6V16.4C0 17.3 0.7 18 1.6 18Z" fill="#4285F4" />
        <path d="M18.5 18H22.4C23.3 18 24 17.3 24 16.4V4.6L18.5 8.7V18Z" fill="#34A853" />
        <path d="M18.5 2V8.7L24 4.6V2.5C24 0.5 21.7 -0.6 20.1 0.6L18.5 2Z" fill="#FBBC04" />
        <path d="M5.5 8.7V2L12 6.8L18.5 2V8.7L12 13.5L5.5 8.7Z" fill="#EA4335" />
        <path d="M0 2.5V4.6L5.5 8.7V2L3.9 0.6C2.3 -0.6 0 0.5 0 2.5Z" fill="#C5221F" />
      </svg>
    ),
  },
  {
    id: "slack",
    label: "Slack",
    node: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5.5 14.8a2 2 0 1 1-2-2h2v2Zm1 0a2 2 0 0 1 4 0v5a2 2 0 1 1-4 0v-5Z" fill="#E01E5A" />
        <path d="M8.5 5.5a2 2 0 1 1 2-2v2h-2Zm0 1a2 2 0 0 1 0 4h-5a2 2 0 1 1 0-4h5Z" fill="#36C5F0" />
        <path d="M18.5 8.5a2 2 0 1 1 2 2h-2v-2Zm-1 0a2 2 0 0 1-4 0v-5a2 2 0 1 1 4 0v5Z" fill="#2EB67D" />
        <path d="M15.5 18.5a2 2 0 1 1-2 2v-2h2Zm0-1a2 2 0 0 1 0-4h5a2 2 0 1 1 0 4h-5Z" fill="#ECB22E" />
      </svg>
    ),
  },
  {
    id: "notion",
    label: "Notion",
    node: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4.5 4.1L15.4 3.3C16.2 3.2 16.7 3.4 17.3 3.9L19.8 5.7C20.2 6 20.4 6.4 20.4 7V19.2C20.4 20.1 19.8 20.7 18.8 20.8L7.1 21.5C6.3 21.5 5.9 21.2 5.4 20.6L3.8 18.5C3.4 17.9 3.2 17.5 3.2 16.7V5.4C3.2 4.6 3.7 4.2 4.5 4.1Z"
          fill="#FFFFFF"
        />
        <path
          d="M9.1 17.4V9.8L14.9 17.2H16.6V8.4H14.8V14.7L9.8 8.3H7.4V17.4H9.1Z"
          fill="#131225"
        />
      </svg>
    ),
  },
  {
    id: "hubspot",
    label: "HubSpot",
    node: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="14.2" cy="12.5" r="3.2" stroke="#FF7A59" strokeWidth="2.3" />
        <circle cx="14.2" cy="4.4" r="1.6" fill="#FF7A59" />
        <line x1="14.2" y1="5.9" x2="14.2" y2="9.3" stroke="#FF7A59" strokeWidth="2.1" />
        <circle cx="6.2" cy="8.2" r="1.8" fill="#FF7A59" />
        <line x1="7.7" y1="9.1" x2="11.3" y2="11" stroke="#FF7A59" strokeWidth="2.1" />
        <circle cx="9.2" cy="18.5" r="1.7" fill="#FF7A59" />
        <line x1="10.4" y1="17.3" x2="12.2" y2="15" stroke="#FF7A59" strokeWidth="2.1" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    node: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20.5 11.7A8.5 8.5 0 0 1 8.1 19.3L4 20.5l1.2-3.9A8.5 8.5 0 1 1 20.5 11.7Z"
          stroke="#25D366"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.4c.6 1 1.4 1.8 2.4 2.4l.4-.4c.2-.1.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.4-2.5 0-1.6-.6-3.7-2.6-4.3-4.3-.4-1.1-.3-2 0-2.5Z"
          fill="#25D366"
        />
      </svg>
    ),
  },
  {
    id: "zendesk",
    label: "Zendesk",
    node: (
      <svg width="28" height="22" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M2 2H11L2 13V2Z" fill="#6EDAA8" />
        <path d="M11 18C11 15.5 9 13.5 6.5 13.5C4 13.5 2 15.5 2 18H11Z" fill="#6EDAA8" />
        <path d="M13 2C13 4.5 15 6.5 17.5 6.5C20 6.5 22 4.5 22 2H13Z" fill="#6EDAA8" />
        <path d="M22 18H13L22 7V18Z" fill="#6EDAA8" />
      </svg>
    ),
  },
  {
    id: "drive",
    label: "Google Drive",
    node: (
      <svg width="28" height="25" viewBox="0 0 24 21" fill="none" aria-hidden="true">
        <path d="M7.5 1.5H16.5L22.5 12H13.5L7.5 1.5Z" fill="#FBBC05" />
        <path d="M1.5 12L7.5 1.5L12 9.5L6 20L1.5 12Z" fill="#34A853" />
        <path d="M6 20L10.5 12H22.5L18 20H6Z" fill="#4285F4" />
      </svg>
    ),
  },
  {
    id: "voice",
    label: "Voice AI",
    node: <PhoneCall size={25} className="text-[#A78BFA]" strokeWidth={2} />,
  },
  {
    id: "pipeline",
    label: "CRM Pipeline",
    node: <Kanban size={25} className="text-[#818CF8]" strokeWidth={2} />,
  },
];

export function EcosystemDarkAx() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Supported communication and workflow channels"
      className="bg-[#F8FAFC] py-12 md:py-20"
    >
      <ContainerV2>
        {/* Taller Dark Architectural Fluted Panel */}
        <div
          className="relative overflow-hidden rounded-[28px] border border-[#27273A] bg-[#0D0D14] py-20 text-white md:py-28 lg:py-36"
          style={{
            backgroundColor: "#0D0D14",
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 14px), radial-gradient(ellipse at 50% 0%, #312E81 0%, #181825 45%, #0D0D14 85%)",
          }}
        >
          {/* Ambient Top Indigo Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -top-24 h-[280px] w-[580px] -translate-x-1/2 rounded-full opacity-20 blur-[95px]"
            style={{
              background: "linear-gradient(270deg, #635BFF 20%, #818CF8 98%)",
            }}
          />

          <AxReveal direction="up" distance={34}>
            <div className="relative z-10 mx-auto max-w-[700px] px-6 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#181825]/80 px-3.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] text-[#E8E5FF]">
                <Link2 size={13} className="text-[#A78BFA]" />
                <span>Connected platform</span>
              </span>

              <h2 className="mt-6 text-[34px] leading-[1.15] font-medium tracking-[-0.025em] text-white md:text-[48px] md:leading-[56px]">
                Tools that work together.
              </h2>

              <p className="mx-auto mt-4 max-w-[580px] text-[16px] leading-[24px] text-[#D4D4D8]">
                HTI One connects your hiring, calling, messaging, campaigns and customer management tools through one platform.
              </p>

              <p className="mt-3 text-[13px] font-medium text-[#A1A1AA]">
                One login. One admin console. Five connected products.
              </p>
            </div>
          </AxReveal>

          {/* Edge-Faded Infinite Horizontal Tile Marquee */}
          <div
            className="group relative z-10 mt-14 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            }}
          >
            <div
              className={`flex w-max items-center gap-5 px-4 ${
                prefersReducedMotion
                  ? ""
                  : "animate-[axDarkMarquee_32s_linear_infinite] group-hover:[animation-play-state:paused]"
              }`}
            >
              {[...CHANNEL_TILES, ...CHANNEL_TILES].map((tile, idx) => (
                <motion.div
                  key={`${tile.id}-${idx}`}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-[114px] w-[114px] shrink-0 flex-col items-center justify-center gap-2.5 rounded-[22px] border border-white/10 bg-[#181825]/95 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#818CF8]/45 hover:bg-[#1E1B4B]/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center">
                    {tile.node}
                  </span>
                  <span className="max-w-full truncate text-[11px] font-medium text-[#D4D4D8]">
                    {tile.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ContainerV2>

      <style jsx>{`
        @keyframes axDarkMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
