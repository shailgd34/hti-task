"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "@phosphor-icons/react";
import { Container, Section } from "@/components/ui/Container";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { HTI_PRODUCTS, type ProductKey } from "@/lib/tokens";
import { useActionModal } from "./ActionModalProvider";
import { HtiOneLogoMark } from "./SiteHeader";

const ADMIN_HIGHLIGHTS = [
  "One login.",
  "One admin console.",
  "Use one or several together.",
] as const;

const MODULE_CONSOLE_DETAILS: Record<
  ProductKey,
  {
    status: string;
    role: string;
    summary: string;
    connectedWith: string;
  }
> = {
  hrveda: {
    status: "Active in workspace",
    role: "Recruitment & AI resume screening",
    summary:
      "Manage job posts, candidate pipelines, AI resume screening, and client or vendor portals in one view.",
    connectedWith: "Syncs shortlisted candidates directly to HTICall and HTIChat.",
  },
  hticall: {
    status: "Active in workspace",
    role: "Business calling, recording & AI voice agents",
    summary:
      "Run outbound and inbound business calls, store call recordings, and automate first-round candidate screenings.",
    connectedWith: "Logs call recordings and transcripts onto HRVeda and HTICRM records.",
  },
  htichat: {
    status: "Active in workspace",
    role: "WhatsApp & web chat with AI assistance",
    summary:
      "Bring WhatsApp Business and website conversations into one shared team inbox with AI-assisted replies.",
    connectedWith: "Updates candidate schedules in HRVeda and contact history in HTICRM.",
  },
  htiomni: {
    status: "Active in workspace",
    role: "Omnichannel campaigns & customer journeys",
    summary:
      "Trigger coordinated WhatsApp, SMS, email, and app notification journeys from live customer events.",
    connectedWith: "Uses live audience lists from HTICRM and replies inside HTIChat.",
  },
  hticrm: {
    status: "Active in workspace",
    role: "Contacts, leads & sales pipeline",
    summary:
      "Organise company contacts, track incoming leads, and move deals cleanly across pipeline stages.",
    connectedWith: "Enriched automatically by HTICall recordings, HTIChat threads, and HTIOmni.",
  },
};

/**
 * Section 5: Interactive Unified Admin Console Section.
 * Pale sage background (#EDF1E8) pairing editorial copy with a live
 * 5-product admin console switcher and detail preview.
 */
export function AdminConsoleSection() {
  const [selectedProduct, setSelectedProduct] = useState<ProductKey>("hrveda");
  const prefersReducedMotion = useReducedMotion();
  const { openModal } = useActionModal();

  const activeMeta =
    HTI_PRODUCTS.find((p) => p.id === selectedProduct) ?? HTI_PRODUCTS[0];
  const detail = MODULE_CONSOLE_DETAILS[selectedProduct];

  return (
    <Section
      id="admin-console"
      sectionName="AdminConsoleSection"
      surface="secondary"
      spacing="compact"
      className="border-b border-border-default py-16 md:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols): Editorial Copy & Highlights */}
          <div className="flex flex-col items-start lg:col-span-5">
            <h2 className="type-h2 text-forest">
              One workspace. Everything connected.
            </h2>
            <p className="type-body-lg mt-4 max-w-[440px] text-text-secondary">
              Access your connected products through one login and one admin console for
              your entire company.
            </p>

            {/* Clean Hairline 3-Point List */}
            <ul className="mt-7 w-full max-w-[380px] divide-y divide-border-strong border-y border-border-strong">
              {ADMIN_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 py-3 text-[14px] font-medium text-text-primary"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-forest text-lime">
                    <Check size={12} weight="bold" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column (7 cols): Interactive Admin Console Shell */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[12px] border border-border-default bg-bg-white shadow-[var(--hti-shadow-md)]">
              {/* Console Top Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-border-default bg-bg-main px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <HtiOneLogoMark className="h-5 w-5" />
                  <span className="font-heading text-[13px] font-medium text-text-primary">
                    HTI One Admin Console
                  </span>
                </div>
                <span className="text-[11px] font-medium text-success">
                  Acme Services · 5 modules available
                </span>
              </div>

              <div className="p-4 md:p-5">
                {/* 5-Product Switcher Bar */}
                <div className="grid grid-cols-2 gap-1.5 rounded-[10px] border border-border-default bg-bg-main p-1.5 sm:grid-cols-5">
                  {HTI_PRODUCTS.map((product) => {
                    const isActive = selectedProduct === product.id;
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => setSelectedProduct(product.id)}
                        className={`relative flex min-h-[68px] flex-col items-center justify-center gap-1.5 rounded-[7px] px-2.5 py-2.5 text-center transition-colors cursor-pointer ${
                          isActive
                            ? "text-text-on-forest"
                            : "text-text-secondary hover:bg-bg-white hover:text-text-primary"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="admin-console-active-tab"
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 rounded-[7px] bg-forest"
                          />
                        )}
                        <ProductIcon
                          product={product.id}
                          size="sm"
                          variant="bare"
                          className={`relative z-10 h-5 w-5 ${
                            isActive ? "text-lime" : "text-forest"
                          }`}
                        />
                        <span className="relative z-10 font-heading text-[12px] font-medium">
                          {product.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Module Detail Frame */}
                <div className="mt-4 rounded-[10px] border border-border-default bg-bg-main/60 p-4 md:p-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedProduct}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-default pb-3.5">
                        <div className="flex items-center gap-3">
                          <ProductIcon
                            product={selectedProduct}
                            size="md"
                            variant="forest"
                          />
                          <div>
                            <div className="font-heading text-[16px] font-medium text-text-primary">
                              {activeMeta.name}
                            </div>
                            <div className="text-[12px] text-text-secondary">
                              {detail.role}
                            </div>
                          </div>
                        </div>

                        <span className="rounded-[5px] bg-lime px-2.5 py-1 text-[11px] font-medium text-deep-forest">
                          {detail.status}
                        </span>
                      </div>

                      <p className="text-[14px] leading-[1.6] text-text-secondary">
                        {detail.summary}
                      </p>

                      <div className="flex flex-col justify-between gap-3 rounded-[8px] border border-border-default bg-bg-white px-3.5 py-3 text-[12px] sm:flex-row sm:items-center">
                        <span className="text-text-secondary">
                          <strong className="font-medium text-forest">Connected:</strong>{" "}
                          {detail.connectedWith}
                        </span>
                        <button
                          type="button"
                          onClick={() => openModal("start-free", activeMeta.name)}
                          className="inline-flex shrink-0 items-center gap-1 font-medium text-forest hover:text-deep-forest cursor-pointer"
                        >
                          <span>Try {activeMeta.name}</span>
                          <ArrowRight size={13} weight="bold" />
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
