"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Users,
  Phone,
  MessageCircle,
  GitBranch,
  Kanban,
} from "lucide-react";
import { ContainerV2 } from "../v2/ui/PrimitivesV2";
import { AX_EASE, AX_VIEWPORT } from "./MotionAx";

const PRODUCT_NAV_ITEMS = [
  {
    id: "hrveda",
    name: "HRVeda",
    label: "Recruitment",
    icon: Users,
  },
  {
    id: "hticall",
    name: "HTICall",
    label: "Business calls",
    icon: Phone,
  },
  {
    id: "htichat",
    name: "HTIChat",
    label: "Messaging",
    icon: MessageCircle,
  },
  {
    id: "htiomni",
    name: "HTIOmni",
    label: "Campaigns",
    icon: GitBranch,
  },
  {
    id: "hticrm",
    name: "HTICRM",
    label: "CRM",
    icon: Kanban,
  },
] as const;

const SCROLL_ITEMS = [
  ...PRODUCT_NAV_ITEMS,
  ...PRODUCT_NAV_ITEMS,
  ...PRODUCT_NAV_ITEMS,
  ...PRODUCT_NAV_ITEMS,
];

export function ProductOverviewStripAx() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      id="product-overview"
      aria-label="HTI One five connected products overview"
      className="bg-[#FAFAFA] pt-0 pb-4 md:pb-0"
    >
      <ContainerV2>
        <motion.nav
          aria-label="Product quick links"
          initial={prefersReducedMotion ? false : { opacity: 0.001 }}
          whileInView={{ opacity: 1 }}
          viewport={AX_VIEWPORT}
          transition={{ duration: 0.45, ease: AX_EASE }}
          className="mx-auto max-w-[1060px]"
        >
          <p className="mb-6 text-center text-[11px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
            FIVE PRODUCTS. ONE PLATFORM.
          </p>

          <div
            className="group relative overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="flex w-max items-start gap-12 animate-[axProductMarquee_26s_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none md:gap-16">
              {SCROLL_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isClone = idx >= PRODUCT_NAV_ITEMS.length;
                return (
                  <a
                    key={`${item.id}-${idx}`}
                    href={`#${item.id}`}
                    tabIndex={isClone ? -1 : undefined}
                    aria-hidden={isClone ? "true" : undefined}
                    className="group/item flex min-w-[116px] shrink-0 flex-col items-center justify-center rounded-[12px] px-2 py-1.5 text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] focus-visible:ring-offset-2 sm:min-w-[136px]"
                  >
                    <Icon
                      size={26}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-[#FF6B35] transition-all duration-200 group-hover/item:-translate-y-0.5 group-hover/item:text-[#C2410C]"
                    />
                    <span className="mt-2.5 text-[15px] leading-[20px] font-semibold tracking-[-0.015em] text-[#111111] transition-colors duration-200 group-hover/item:text-[#C2410C]">
                      {item.name}
                    </span>
                    <span className="mt-0.5 text-[13px] leading-[18px] text-[#525252] transition-colors duration-200 group-hover/item:text-[#111111]">
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.nav>
      </ContainerV2>

      <style jsx>{`
        @keyframes axProductMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
