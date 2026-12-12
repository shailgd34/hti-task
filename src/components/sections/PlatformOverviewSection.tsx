"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container, Section } from "@/components/ui/Container";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { HTI_PRODUCTS, type ProductKey } from "@/lib/tokens";
import { HtiOneLogoMark } from "./SiteHeader";

interface HubNodePosition {
  id: ProductKey;
  xPercent: number;
  yPercent: number;
  lineEnd: { x: number; y: number };
}

const DESKTOP_NODES: HubNodePosition[] = [
  { id: "hrveda", xPercent: 50, yPercent: 14, lineEnd: { x: 400, y: 74 } },
  { id: "hticall", xPercent: 83, yPercent: 38, lineEnd: { x: 644, y: 158 } },
  { id: "htichat", xPercent: 72, yPercent: 82, lineEnd: { x: 562, y: 314 } },
  { id: "htiomni", xPercent: 28, yPercent: 82, lineEnd: { x: 238, y: 314 } },
  { id: "hticrm", xPercent: 17, yPercent: 38, lineEnd: { x: 156, y: 158 } },
];

const PLATFORM_PILLARS = [
  {
    index: "01",
    title: "One login",
    body: "Every team member enters through a single workspace without juggling separate credentials.",
  },
  {
    index: "02",
    title: "One admin console",
    body: "Enable one product today or manage all five together from one company workspace.",
  },
  {
    index: "03",
    title: "Connected workflows",
    body: "Candidate profiles, call recordings, WhatsApp threads, and CRM deals stay synced automatically.",
  },
] as const;

/**
 * Signature Connected Platform Visual.
 * Places HTI One at the centre of an architectural hub-and-spoke diagram
 * connecting HRVeda, HTICall, HTIChat, HTIOmni, and HTICRM with slow directional signals.
 */
export function PlatformOverviewSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="platform-overview"
      sectionName="PlatformOverviewSection"
      surface="white"
      spacing="none"
      className="border-b border-border-default py-16 md:py-24"
    >
      <Container>
        {/* Two-Tone Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="type-h2 text-text-primary">
              Five tools,{" "}
              <span className="text-text-secondary">one shared memory.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="type-body text-text-secondary">
              Instead of copying candidate notes, call logs, and customer chats across
              separate apps, HTI One connects every module around one shared workspace.
            </p>
          </div>
        </div>

        {/* Architectural Hub-and-Spoke Diagram */}
        <div className="mt-10 overflow-hidden rounded-[10px] border border-border-default bg-bg-main">
          {/* Desktop Hub-and-Spoke Canvas */}
          <div className="hti-grid-lines relative hidden h-[400px] w-full md:block">
            {/* SVG Connection Paths & Slow Signals */}
            <svg
              viewBox="0 0 800 400"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Concentric Orbit Hairline */}
              <circle
                cx="400"
                cy="200"
                r="142"
                stroke="#DFE5DC"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Spoke Lines from Center (400, 200) to Each Product Node */}
              {DESKTOP_NODES.map((node, idx) => (
                <g key={node.id}>
                  <line
                    x1="400"
                    y1="200"
                    x2={node.lineEnd.x}
                    y2={node.lineEnd.y}
                    stroke="#C7D0C3"
                    strokeWidth="1.25"
                  />
                  {!prefersReducedMotion && (
                    <motion.circle
                      r="3.5"
                      fill="#12372A"
                      stroke="#D4F478"
                      strokeWidth="1.5"
                      initial={{ cx: 400, cy: 200, opacity: 0 }}
                      animate={{
                        cx: [400, node.lineEnd.x],
                        cy: [200, node.lineEnd.y],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        delay: idx * 0.65,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </g>
              ))}
            </svg>

            {/* Center Hub: HTI One Shared Workspace */}
            <div
              className="absolute left-1/2 top-1/2 z-10 flex w-[228px] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-[8px] border border-forest bg-forest px-5 py-4 text-center text-text-on-forest shadow-[var(--hti-shadow-md)]"
              style={{ left: "50%", top: "50%" }}
            >
              <HtiOneLogoMark className="h-8 w-8" />
              <div className="mt-2 font-heading text-[15px] font-semibold">
                HTI One Workspace
              </div>
              <div className="mt-0.5 text-[11px] text-lime">
                Shared contacts · Live context
              </div>
            </div>

            {/* Five Connected Product Nodes */}
            {DESKTOP_NODES.map((pos) => {
              const product = HTI_PRODUCTS.find((p) => p.id === pos.id)!;
              return (
                <a
                  key={product.id}
                  href={`#product-${product.id}`}
                  style={{
                    left: `${pos.xPercent}%`,
                    top: `${pos.yPercent}%`,
                  }}
                  className="group absolute z-10 flex w-[216px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-[8px] border border-border-default bg-bg-white px-3.5 py-2.5 shadow-[var(--hti-shadow-xs)] transition-colors hover:border-forest"
                >
                  <ProductIcon
                    product={product.id}
                    size="sm"
                    variant="surface"
                    className="transition-colors group-hover:bg-forest group-hover:text-lime"
                  />
                  <div className="min-w-0">
                    <div className="font-heading text-[13px] font-semibold text-text-primary">
                      {product.name}
                    </div>
                    <div className="text-[11px] leading-[1.3] text-text-secondary">
                      {product.category}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Mobile Structured Hub-and-Spoke Layout (< md) */}
          <div className="flex flex-col gap-3 p-5 md:hidden">
            <div className="flex items-center gap-3 rounded-[8px] border border-forest bg-forest p-4 text-text-on-forest">
              <HtiOneLogoMark className="h-8 w-8" />
              <div>
                <div className="font-heading text-[15px] font-semibold">
                  HTI One Shared Workspace
                </div>
                <div className="text-[12px] text-lime">
                  One login · Shared context across modules
                </div>
              </div>
            </div>

            <div className="ml-4 flex flex-col gap-2 border-l border-border-strong pl-4">
              {HTI_PRODUCTS.map((product) => (
                <a
                  key={product.id}
                  href={`#product-${product.id}`}
                  className="flex items-center gap-3 rounded-[8px] border border-border-default bg-bg-white p-3"
                >
                  <ProductIcon product={product.id} size="sm" variant="surface" />
                  <div className="min-w-0">
                    <div className="font-heading text-[14px] font-semibold text-text-primary">
                      {product.name}
                    </div>
                    <div className="text-[12px] leading-[1.45] text-text-secondary">
                      {product.tagline}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Hairline-Divided Platform Pillars Strip */}
          <div className="grid grid-cols-1 divide-y divide-border-default border-t border-border-default bg-bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {PLATFORM_PILLARS.map((pillar) => (
              <div key={pillar.index} className="p-6">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] font-semibold text-forest">
                    {pillar.index}
                  </span>
                  <h3 className="font-heading text-[16px] font-semibold text-text-primary">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2 text-[14px] leading-[1.6] text-text-secondary">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
