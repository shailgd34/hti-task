"use client";

import React from "react";
import {
  Lightning,
  EnvelopeSimple,
  DeviceMobile,
  Check,
  Checks,
  UserPlus,
  PhoneCall,
  CheckCircle,
  TrendUp,
} from "@phosphor-icons/react";
import { Container, Section } from "@/components/ui/Container";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { VoiceWaveformLottie } from "@/components/ui/VoiceWaveformLottie";

const HRVEDA_PIPELINE = [
  {
    stage: "Shortlisted",
    avatar: "/assets/images/avatar-tanya.jpg",
    name: "Neha Kapoor",
    meta: "AI match 94%",
  },
  {
    stage: "Interview",
    avatar: "/assets/images/avatar-rohan.jpg",
    name: "Rohan Mehta",
    meta: "Tue · 11:00 AM",
  },
  {
    stage: "Hired",
    avatar: "/assets/images/avatar-neha.jpg",
    name: "Tanya Shah",
    meta: "Offer accepted",
  },
] as const;

const CRM_STAGES = [
  {
    stage: "New",
    company: "Arco Foods",
    value: "₹4.2L",
    cardClass: "border-border-default bg-bg-main",
    stageClass: "text-text-secondary",
  },
  {
    stage: "Contacted",
    company: "Mosaic Co.",
    value: "₹1.8L",
    cardClass: "border-border-default bg-bg-main",
    stageClass: "text-text-secondary",
  },
  {
    stage: "In progress",
    company: "Meraki Labs",
    value: "₹6.0L",
    cardClass: "border-border-default bg-bg-main",
    stageClass: "text-text-secondary",
  },
  {
    stage: "Won",
    company: "Naya Retail",
    value: "₹3.5L",
    cardClass: "border-forest/25 bg-bg-secondary",
    stageClass: "text-forest",
  },
] as const;

function WhatsAppMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#247A4D" />
      <path
        d="M16.2 14.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1-.1.2-.6.7-.7.8-.1.1-.3.2-.5.1-.2-.1-1-.4-1.8-1.1-.7-.6-1.1-1.4-1.3-1.6-.1-.2 0-.3.1-.4.1-.1.2-.2.3-.4.1-.1.1-.2.2-.3.1-.1 0-.3 0-.4-.1-.1-.5-1.2-.7-1.6-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.1.8 2.2.9 2.3.1.2 1.6 2.5 3.9 3.4.5.2 1 .4 1.3.5.5.2 1 .1 1.4.1.4-.1 1.3-.5 1.5-1 .2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Section 2: Unified Product Ecosystem.
 * Aligned asymmetric 2-row composition with custom product symbols,
 * Phosphor UI icons, and synchronized inner card baselines.
 */
export function ProductSuiteSection() {
  return (
    <Section
      id="product-suite"
      sectionName="ProductSuiteSection"
      surface="main"
      spacing="default"
      className="border-b border-border-default"
    >
      <Container>
        {/* Editorial Split Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className="type-h2 max-w-[540px] text-forest">
            Five products. One
            <br />
            connected workspace.
          </h2>
          <p className="type-body max-w-[380px] text-text-secondary lg:text-right">
            Start with the tools you need today and connect more as your business grows.
          </p>
        </div>

        {/* Row 1: HRVeda (7 cols) + HTICall (5 cols) */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* HRVeda — Soft Sage Surface */}
          <article
            id="product-hrveda"
            className="flex flex-col justify-between gap-7 rounded-[12px] border border-border-default bg-bg-secondary p-6 md:p-8 lg:col-span-7"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <ProductIcon product="hrveda" size="sm" variant="forest" />
                <span className="font-heading text-[14px] font-semibold text-forest">
                  HRVeda
                </span>
              </div>
              <h3 className="type-h3 mt-1 text-text-primary">
                Find the right people, faster.
              </h3>
              <p className="max-w-[490px] text-[14px] leading-[1.6] text-text-secondary">
                Manage job posts, candidate tracking, AI resume screening and client and
                vendor portals.
              </p>
            </div>

            {/* Inner White Recruitment Workspace */}
            <div className="rounded-[10px] border border-border-default bg-bg-white p-4 shadow-[var(--hti-shadow-xs)] md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-[13px] font-semibold text-text-primary">
                  Product Designer · 24 candidates
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-forest px-3 py-1.5 text-[12px] font-medium text-text-on-forest">
                  <UserPlus size={14} />
                  <span>Add candidate</span>
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {HRVEDA_PIPELINE.map((item) => (
                  <div
                    key={item.stage}
                    className="flex flex-col justify-between rounded-[8px] border border-border-default bg-bg-main/80 p-3"
                  >
                    <div className="text-[11px] font-medium text-text-secondary">
                      {item.stage}
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="hti-photo-grade h-6 w-6 shrink-0 rounded-full border border-border-default object-cover"
                      />
                      <span className="truncate text-[12px] font-medium text-text-primary">
                        {item.name}
                      </span>
                    </div>
                    <div className="mt-2.5 text-[11px] font-medium text-text-secondary">
                      {item.meta}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* HTICall — Deep Forest Surface */}
          <article
            id="product-hticall"
            className="flex flex-col justify-between gap-7 rounded-[12px] border border-forest-border bg-deep-forest p-6 text-text-on-forest md:p-8 lg:col-span-5"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <ProductIcon product="hticall" size="sm" variant="lime" />
                <span className="font-heading text-[14px] font-semibold text-text-on-forest">
                  HTICall
                </span>
              </div>
              <h3 className="type-h3 mt-1 text-text-on-forest">
                Make every call count.
              </h3>
              <p className="text-[14px] leading-[1.6] text-text-on-forest-muted">
                Business calling, call recording and AI voice agents for first-round
                screening calls.
              </p>
            </div>

            {/* Inner Elevated Voice Screening Interface */}
            <div className="rounded-[10px] border border-forest-border bg-forest p-4 md:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/images/avatar-tanya.jpg"
                    alt="Neha Kapoor"
                    className="hti-photo-grade h-8 w-8 shrink-0 rounded-full border border-lime/40 object-cover"
                  />
                  <div>
                    <div className="text-[13px] font-medium text-text-on-forest">
                      Neha Kapoor
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-text-on-forest-muted">
                      <PhoneCall size={11} className="text-lime" />
                      <span>AI screening · 08:42</span>
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 rounded-[6px] bg-lime px-2.5 py-1 text-[11px] font-semibold text-deep-forest">
                  <CheckCircle size={12} weight="fill" />
                  <span>Completed</span>
                </span>
              </div>

              {/* Centered Lime Audio Waveform */}
              <div className="my-5 flex justify-center">
                <VoiceWaveformLottie className="h-9 w-[124px]" />
              </div>

              <div className="border-t border-forest-border pt-3 text-[11px] text-text-on-forest-muted">
                Skills verified: Figma, user research, SaaS experience
              </div>
            </div>
          </article>
        </div>

        {/* Row 2: 3 Aligned Cards (HTIChat / HTIOmni / HTICRM) */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* HTIChat — White Surface */}
          <article
            id="product-htichat"
            className="flex flex-col justify-between gap-6 rounded-[12px] border border-border-default bg-bg-white p-6 md:p-7 lg:col-span-4"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <ProductIcon product="htichat" size="sm" variant="surface" />
                <span className="font-heading text-[14px] font-semibold text-forest">
                  HTIChat
                </span>
              </div>
              <h3 className="mt-1 font-heading text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-text-primary">
                Every conversation, one inbox.
              </h3>
              <p className="text-[14px] leading-[1.55] text-text-secondary lg:min-h-[44px]">
                Manage WhatsApp and web chat with an AI assistant for common questions.
              </p>
            </div>

            {/* Inner Chat Thread Preview */}
            <div className="flex flex-1 flex-col justify-between rounded-[10px] border border-border-default bg-bg-white p-4 shadow-[var(--hti-shadow-xs)]">
              <div className="flex items-center justify-between gap-2.5 border-b border-border-default pb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bg-secondary font-heading text-[10px] font-semibold text-forest">
                    KG
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[12px] font-semibold text-text-primary">
                      Karan Gupta
                    </div>
                    <div className="truncate text-[11px] text-text-secondary">
                      Interview availability
                    </div>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-success">
                  <WhatsAppMark className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </span>
              </div>

              <div className="mt-3 flex flex-col gap-2 text-[12px]">
                <div className="rounded-[6px] bg-bg-secondary px-3 py-2 text-text-primary">
                  Can I confirm my interview slot?
                </div>
                <div className="rounded-[6px] bg-forest px-3 py-2 text-text-on-forest">
                  Yes, your Tuesday slot is reserved.
                </div>
              </div>

              <div className="mt-3 flex items-center justify-end gap-1 text-[10px] font-medium text-text-secondary">
                <span>Delivered</span>
                <Checks size={12} className="text-success" />
              </div>
            </div>
          </article>

          {/* HTIOmni — Soft Sage Surface */}
          <article
            id="product-htiomni"
            className="flex flex-col justify-between gap-6 rounded-[12px] border border-border-default bg-bg-secondary p-6 md:p-7 lg:col-span-4"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <ProductIcon product="htiomni" size="sm" variant="forest" />
                <span className="font-heading text-[14px] font-semibold text-forest">
                  HTIOmni
                </span>
              </div>
              <h3 className="mt-1 font-heading text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-text-primary">
                Reach customers wherever they are.
              </h3>
              <p className="text-[14px] leading-[1.55] text-text-secondary lg:min-h-[44px]">
                Create campaigns across WhatsApp, SMS, email and app notifications.
              </p>
            </div>

            {/* Campaign Trigger -> WhatsApp -> Email / SMS */}
            <div className="flex flex-1 flex-col justify-center text-[12px]">
              <div className="flex items-center gap-2.5 rounded-[8px] border border-border-default bg-bg-white px-3.5 py-2.5 font-medium text-text-primary">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border border-border-default bg-bg-main text-forest">
                  <Lightning size={13} weight="fill" />
                </span>
                <span>Campaign trigger</span>
              </div>

              <div className="ml-6 h-3.5 border-l border-border-strong" aria-hidden="true" />

              <div className="flex items-center gap-2.5 rounded-[8px] border border-border-default bg-bg-white px-3.5 py-2.5 font-medium text-text-primary">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border border-border-default bg-bg-main">
                  <WhatsAppMark className="h-3.5 w-3.5" />
                </span>
                <span>WhatsApp message</span>
              </div>

              <div className="ml-6 h-3.5 border-l border-border-strong" aria-hidden="true" />

              <div className="grid grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2 rounded-[8px] border border-border-default bg-bg-white px-3 py-2.5 font-medium text-text-primary">
                  <EnvelopeSimple size={14} className="text-forest" />
                  <span>Email</span>
                </div>
                <div className="flex items-center gap-2 rounded-[8px] border border-border-default bg-bg-white px-3 py-2.5 font-medium text-text-primary">
                  <DeviceMobile size={14} className="text-forest" />
                  <span>SMS</span>
                </div>
              </div>
            </div>
          </article>

          {/* HTICRM — White Surface */}
          <article
            id="product-hticrm"
            className="flex flex-col justify-between gap-6 rounded-[12px] border border-border-default bg-bg-white p-6 md:p-7 lg:col-span-4"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <ProductIcon product="hticrm" size="sm" variant="surface" />
                <span className="font-heading text-[14px] font-semibold text-forest">
                  HTICRM
                </span>
              </div>
              <h3 className="mt-1 font-heading text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-text-primary">
                Keep relationships moving.
              </h3>
              <p className="text-[14px] leading-[1.55] text-text-secondary lg:min-h-[44px]">
                Organise contacts, manage leads and track your sales pipeline.
              </p>
            </div>

            {/* Aligned 4-Stage Pipeline Board */}
            <div className="flex flex-1 flex-col justify-between rounded-[10px] border border-border-default bg-bg-main/60 p-3.5">
              <div className="mb-3 flex items-center justify-between border-b border-border-default pb-2.5 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-text-primary">
                  <TrendUp size={13} className="text-forest" />
                  <span>Active pipeline</span>
                </span>
                <span className="font-mono font-medium text-forest">₹15.5L</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {CRM_STAGES.map((col) => (
                  <div
                    key={col.stage}
                    className={`rounded-[6px] border p-2.5 ${col.cardClass}`}
                  >
                    <div className={`text-[10px] font-semibold uppercase tracking-[0.04em] ${col.stageClass}`}>
                      {col.stage}
                    </div>
                    <div className="mt-1.5 truncate text-[12px] font-semibold text-text-primary">
                      {col.company}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-text-secondary">
                      {col.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Shared Platform Footer Strip */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-border-default pt-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-[14px] font-medium text-text-primary">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[4px] bg-lime text-deep-forest">
              <Check size={12} weight="bold" />
            </span>
            <span>One login. One admin console. Five connected products.</span>
          </div>
          <a
            href="#workflow-automation"
            className="text-[14px] font-medium text-forest hover:text-deep-forest"
          >
            See how everything connects →
          </a>
        </div>
      </Container>
    </Section>
  );
}
