"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, FunnelSimple } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { useActionModal } from "./ActionModalProvider";

export type SolutionTabId = "staffing" | "hr" | "customer";

interface SolutionTabConfig {
  id: SolutionTabId;
  tabLabel: string;
  headline: string;
  description: string;
  benefits: [string, string, string];
  preview: {
    eyebrow: string;
    title: string;
    metrics: [
      { label: string; value: string; sub: string; highlight?: boolean },
      { label: string; value: string; sub: string; highlight?: boolean },
      { label: string; value: string; sub: string; highlight?: boolean },
    ];
    rows: Array<{ name: string; status: string; avatar: string }>;
  };
}

const SOLUTION_TABS: SolutionTabConfig[] = [
  {
    id: "staffing",
    tabLabel: "Staffing agencies",
    headline: "Manage high-volume hiring without the busywork.",
    description:
      "Keep every candidate, client requirement and interview step in one connected workflow.",
    benefits: [
      "Track candidates and client requirements.",
      "Automate resume screening and initial calls.",
      "Keep candidate communication connected.",
    ],
    preview: {
      eyebrow: "Client requirement",
      title: "Product Designers · 3 roles",
      metrics: [
        { label: "New applications", value: "18", sub: "6 screened today", highlight: true },
        { label: "Screening calls", value: "7", sub: "4 complete" },
        { label: "Interviews", value: "4", sub: "This week" },
      ],
      rows: [
        {
          name: "Neha Kapoor",
          status: "Screened · 94% match",
          avatar: "/assets/images/avatar-tanya.jpg",
        },
        {
          name: "Rohan Mehta",
          status: "Call scheduled · Today",
          avatar: "/assets/images/avatar-rohan.jpg",
        },
      ],
    },
  },
  {
    id: "hr",
    tabLabel: "Growing HR teams",
    headline: "Build a better hiring process with a smaller team.",
    description:
      "Publish openings, screen incoming resumes and coordinate panel interviews from one shared workspace.",
    benefits: [
      "Manage job posts and applications.",
      "Reduce repetitive screening tasks.",
      "Coordinate interviews and candidate communication.",
    ],
    preview: {
      eyebrow: "Active opening",
      title: "Operations Leads · 2 roles",
      metrics: [
        { label: "Applicants", value: "24", sub: "9 shortlisted", highlight: true },
        { label: "Voice screens", value: "9", sub: "6 completed" },
        { label: "Panel slots", value: "5", sub: "Confirmed" },
      ],
      rows: [
        {
          name: "Tanya Shah",
          status: "Offer accepted · Joining Mon",
          avatar: "/assets/images/avatar-neha.jpg",
        },
        {
          name: "Rohan Mehta",
          status: "Panel interview · Thu 11 AM",
          avatar: "/assets/images/avatar-rohan.jpg",
        },
      ],
    },
  },
  {
    id: "customer",
    tabLabel: "Customer teams",
    headline: "Keep every customer conversation connected.",
    description:
      "Unite business calling, WhatsApp conversations, omnichannel campaigns and CRM pipeline in one workspace.",
    benefits: [
      "Manage business calls and recordings.",
      "Bring WhatsApp and web chat into one inbox.",
      "Organise contacts, leads and campaigns.",
    ],
    preview: {
      eyebrow: "Shared customer queue",
      title: "Support & Sales · Live",
      metrics: [
        { label: "Active chats", value: "32", sub: "WhatsApp & Web", highlight: true },
        { label: "Calls logged", value: "19", sub: "All recorded" },
        { label: "Open deals", value: "14", sub: "Synced to CRM" },
      ],
      rows: [
        {
          name: "Neha Kapoor",
          status: "WhatsApp · Replied 2m ago",
          avatar: "/assets/images/avatar-tanya.jpg",
        },
        {
          name: "Rohan Mehta",
          status: "HTICall · Follow-up logged",
          avatar: "/assets/images/avatar-rohan.jpg",
        },
      ],
    },
  },
];

/**
 * Section 4: Audience-Specific Solutions.
 * Features clean underline tabs and a two-column editorial + sage-framed UI layout.
 */
export function SolutionsSection() {
  const [activeTab, setActiveTab] = useState<SolutionTabId>("staffing");
  const prefersReducedMotion = useReducedMotion();
  const { openModal } = useActionModal();

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<SolutionTabId>;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };
    window.addEventListener("hti:select-solution", handler);
    return () => window.removeEventListener("hti:select-solution", handler);
  }, []);

  const current = SOLUTION_TABS.find((t) => t.id === activeTab) ?? SOLUTION_TABS[0];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveTab(SOLUTION_TABS[(idx + 1) % SOLUTION_TABS.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab(
        SOLUTION_TABS[(idx - 1 + SOLUTION_TABS.length) % SOLUTION_TABS.length].id
      );
    }
  };

  return (
    <Section
      id="solutions"
      sectionName="SolutionsSection"
      surface="main"
      spacing="default"
      className="border-b border-border-default"
    >
      <Container>
        <h2 className="type-h2 max-w-[540px] text-forest">
          Different teams. One
          <br />
          smarter way to work.
        </h2>

        {/* Clean Underline Tab Bar */}
        <div
          role="tablist"
          aria-label="Audience solutions"
          className="mt-8 flex flex-nowrap gap-6 overflow-x-auto border-b border-border-default [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SOLUTION_TABS.map((tab, idx) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`audience-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`audience-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative min-h-[44px] shrink-0 pb-3 text-[14px] font-medium transition-colors cursor-pointer ${
                  selected
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <span>{tab.tabLabel}</span>
                {selected && (
                  <motion.span
                    layoutId="audience-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-lime"
                    transition={{ duration: 0.2 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Two-Column Tab Content */}
        <div
          role="tabpanel"
          id={`audience-panel-${current.id}`}
          aria-labelledby={`audience-tab-${current.id}`}
          className="mt-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left Column (5 cols): Outcome Headline, Description, 3 Benefits, CTA */}
              <div className="flex flex-col items-start lg:col-span-5">
                <h3 className="type-h3 text-text-primary">{current.headline}</h3>
                <p className="type-body mt-3 max-w-[440px] text-text-secondary">
                  {current.description}
                </p>

                <ul className="mt-6 flex flex-col gap-3">
                  {current.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-text-primary"
                    >
                      <Check
                        size={15}
                        weight="bold"
                        className="mt-1 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Button
                    variant="primary"
                    rightIcon={<ArrowRight size={15} weight="bold" />}
                    onClick={() => openModal("start-free")}
                    className="rounded-[8px]"
                  >
                    Start free
                  </Button>
                </div>
              </div>

              {/* Right Column (7 cols): Sage-Framed White Product Card */}
              <div className="rounded-[14px] border border-border-default bg-bg-secondary p-4 md:p-5 lg:col-span-7">
                <div className="rounded-[10px] border border-border-default bg-bg-white p-5 shadow-[var(--hti-shadow-xs)]">
                  {/* Card Top Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-medium text-text-secondary">
                        {current.preview.eyebrow}
                      </div>
                      <div className="mt-1 font-heading text-[18px] font-semibold text-text-primary">
                        {current.preview.title}
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-border-default bg-bg-white px-3 py-1.5 text-[12px] font-medium text-text-secondary">
                      <FunnelSimple size={13} />
                      <span>Filter</span>
                    </span>
                  </div>

                  {/* Three Metric Tiles */}
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {current.preview.metrics.map((m) => (
                      <div
                        key={m.label}
                        className={`rounded-[8px] border border-border-default p-3.5 ${
                          m.highlight ? "bg-bg-secondary/75" : "bg-bg-white"
                        }`}
                      >
                        <div className="text-[11px] text-text-secondary">{m.label}</div>
                        <div className="mt-2 font-heading text-[24px] font-semibold leading-none text-text-primary">
                          {m.value}
                        </div>
                        <div className="mt-2 text-[11px] text-text-secondary">{m.sub}</div>
                      </div>
                    ))}
                  </div>

                  {/* Two Clean Candidate / Contact Rows */}
                  <div className="mt-5 divide-y divide-border-default border-t border-border-default">
                    {current.preview.rows.map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={row.avatar}
                            alt={row.name}
                            className="hti-photo-grade h-6 w-6 rounded-full border border-border-default object-cover"
                          />
                          <span className="text-[13px] font-medium text-text-primary">
                            {row.name}
                          </span>
                        </div>
                        <span className="text-[12px] text-text-secondary">
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  );
}
