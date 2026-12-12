"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  PhoneCall,
  Play,
  Pause,
  Send,
  Mail,
  MessageSquare,
  Clock,
  Calendar,
  FileText,
  Sparkles,
  ArrowRight,
  UserCheck,
} from "lucide-react";
import {
  ContainerV2,
  SectionHeaderV2,
  ProductIconV2,
  ButtonV2,
} from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";
import { PRODUCTS_V2, type ProductIdV2 } from "@/lib/tokens-v2";

export function EcosystemTabsSectionV2() {
  const [activeId, setActiveId] = useState<ProductIdV2>("hrveda");
  const [callPlaying, setCallPlaying] = useState(false);
  const { openModal } = useActionModalV2();
  const prefersReducedMotion = useReducedMotion();

  const activeProduct =
    PRODUCTS_V2.find((p) => p.id === activeId) ?? PRODUCTS_V2[0];

  const scrollToDetail = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="platform"
      className="border-b border-[#E9E9EC] bg-[#FAF2F4] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeaderV2
            eyebrow="THE HTI ONE PLATFORM"
            heading="Five products. One connected business."
            description="Choose the tools your team needs today and connect more as your business grows."
          />
          <ButtonV2
            variant="outline"
            onClick={() => openModal("book-demo", activeId)}
            withArrow
            className="shrink-0 self-start lg:self-auto"
          >
            See {activeProduct.name} live
          </ButtonV2>
        </div>

        {/* Personio-Inspired Five-Product Interactive Tabs */}
        <div
          role="tablist"
          aria-label="HTI One product ecosystem"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {PRODUCTS_V2.map((prod) => {
            const isActive = activeId === prod.id;
            return (
              <button
                key={prod.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveId(prod.id)}
                className={`flex min-h-[84px] flex-col justify-between rounded-[14px] border p-4 text-left transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "border-[#1A1A31] bg-white shadow-[0_8px_24px_-4px_rgba(26,26,49,0.10)]"
                    : "border-[#E9E9EC] bg-white/70 hover:border-[#D3D3D8] hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ProductIconV2 productId={prod.id} size="sm" />
                    <span className="font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[#1A1A31]">
                      {prod.name}
                    </span>
                  </div>
                  {isActive && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: prod.accent }}
                    />
                  )}
                </div>
                <p className="mt-2.5 text-[12px] leading-[17px] text-[#515164]">
                  {prod.shortLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Dynamic Preview Panel — 5 Distinct Product Interface States */}
        <div className="mt-6 overflow-hidden rounded-[20px] border border-[#E9E9EC] bg-white shadow-[0_12px_36px_-6px_rgba(26,26,49,0.08)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Contextual Explanation Column */}
              <div className="flex flex-col justify-between border-b border-[#E9E9EC] p-6 md:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
                <div>
                  <div className="flex items-center gap-2.5">
                    <ProductIconV2 productId={activeProduct.id} size="md" />
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-wider text-[#61616D]">
                        {activeProduct.category}
                      </p>
                      <h3 className="v2-h4 text-[#1A1A31]">
                        {activeProduct.name}
                      </h3>
                    </div>
                  </div>

                  <p className="v2-body mt-4 text-[#515164]">
                    {activeProduct.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {activeProduct.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-[#1A1A31]"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0"
                          style={{
                            color:
                              activeProduct.id === "htichat"
                                ? "#166534"
                                : activeProduct.id === "htiomni"
                                ? "#92400E"
                                : activeProduct.id === "hticrm"
                                ? "#1E40AF"
                                : activeProduct.foreground,
                          }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E9E9EC] pt-5">
                  <ButtonV2
                    variant="primary"
                    size="sm"
                    onClick={() => openModal("start-free", activeProduct.id)}
                  >
                    Start free
                  </ButtonV2>
                  <button
                    type="button"
                    onClick={() => scrollToDetail(activeProduct.id)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#C60F35] hover:underline cursor-pointer"
                  >
                    Deep dive <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Right Tailored Product UI Visual (unique per module) */}
              <div
                className="p-5 sm:p-8 lg:col-span-8"
                style={{ backgroundColor: `${activeProduct.background}55` }}
              >
                {activeId === "hrveda" && (
                  <div className="rounded-[16px] border border-[#E9E9EC] bg-white p-5 shadow-[0_4px_16px_-2px_rgba(26,26,49,0.06)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E9EC] pb-3.5">
                      <div>
                        <p className="text-[14px] font-bold text-[#1A1A31]">
                          Senior Operations Executive — Mumbai
                        </p>
                        <p className="text-[12px] text-[#61616D]">
                          HRVeda Applicant Tracking & Resume Screening
                        </p>
                      </div>
                      <span className="rounded-[6px] bg-[#FFEBEF] px-2.5 py-1 text-[12px] font-semibold text-[#C60F35]">
                        Client Portal Synced
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {[
                        {
                          name: "Kavita Iyer",
                          exp: "5 yrs • Supply Operations",
                          badge: "AI Screened",
                          stage: "Shortlisted",
                          cls: "bg-[#D7F7EC] text-[#166534]",
                        },
                        {
                          name: "Vikram Kulkarni",
                          exp: "4 yrs • Vendor Coordination",
                          badge: "Skills verified",
                          stage: "Screening call",
                          cls: "bg-[#E6F6F7] text-[#007C85]",
                        },
                        {
                          name: "Meera Nair",
                          exp: "6 yrs • Fleet & ERP",
                          badge: "Client review",
                          stage: "Interview stage",
                          cls: "bg-[#E3E3EF] text-[#1A1A31]",
                        },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E9E9EC] bg-[#F9F9F9] px-4 py-3"
                        >
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFEBEF] text-[12px] font-bold text-[#C60F35]">
                              {row.name
                                .split(" ")
                                .map((w) => w[0])
                                .join("")}
                            </span>
                            <div>
                              <p className="text-[14px] font-semibold text-[#1A1A31]">
                                {row.name}
                              </p>
                              <p className="text-[12px] text-[#61616D]">
                                {row.exp}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#E9E9EC] bg-white px-2 py-0.5 text-[11px] font-medium text-[#515164]">
                              <FileText size={11} /> {row.badge}
                            </span>
                            <span
                              className={`rounded-[6px] px-2.5 py-0.5 text-[11px] font-semibold ${row.cls}`}
                            >
                              {row.stage}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeId === "hticall" && (
                  <div className="rounded-[16px] border border-[#CDECEF] bg-white p-5 shadow-[0_4px_16px_-2px_rgba(26,26,49,0.06)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E9EC] pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E6F6F7] text-[#007C85]">
                          <PhoneCall size={17} />
                        </span>
                        <div>
                          <p className="text-[14px] font-bold text-[#1A1A31]">
                            AI Screening Call — Rohan Sharma
                          </p>
                          <p className="text-[12px] text-[#61616D]">
                            +91 98204 ••••• • Outbound screening recorded
                          </p>
                        </div>
                      </div>
                      <span className="rounded-[6px] bg-[#E6F6F7] px-2.5 py-1 text-[12px] font-semibold text-[#007C85]">
                        Call Recorded
                      </span>
                    </div>

                    <div className="mt-4 rounded-[12px] border border-[#E9E9EC] bg-[#F0F8F8] p-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setCallPlaying((p) => !p)}
                          aria-label={callPlaying ? "Pause playback" : "Play recording"}
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#07A2AD] text-white hover:bg-[#007C85] cursor-pointer"
                        >
                          {callPlaying ? <Pause size={16} /> : <Play size={16} />}
                        </button>
                        <div className="flex flex-1 items-center gap-1 h-8">
                          {[35, 65, 90, 50, 75, 45, 95, 60, 80, 40, 70, 85, 55, 45, 75, 60, 35, 50].map(
                            (h, i) => (
                              <span
                                key={i}
                                className={`flex-1 rounded-full transition-all duration-300 ${
                                  callPlaying && i % 2 === 0
                                    ? "bg-[#007C85]"
                                    : "bg-[#07A2AD]/65"
                                }`}
                                style={{ height: `${callPlaying ? Math.min(100, h + 12) : h}%` }}
                              />
                            )
                          )}
                        </div>
                        <span className="text-[12px] font-semibold text-[#1A1A31]">
                          02:14
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="rounded-[10px] border border-[#E9E9EC] bg-[#F9F9F9] p-3">
                        <p className="text-[11px] font-semibold uppercase text-[#007C85]">
                          Notice Period Asked
                        </p>
                        <p className="mt-1 text-[13px] font-medium text-[#1A1A31]">
                          “Available within 15 days; open to Bengaluru shift.”
                        </p>
                      </div>
                      <div className="rounded-[10px] border border-[#E9E9EC] bg-[#F9F9F9] p-3">
                        <p className="text-[11px] font-semibold uppercase text-[#007C85]">
                          Next Step Synced
                        </p>
                        <p className="mt-1 text-[13px] font-medium text-[#1A1A31]">
                          Summary attached directly to HRVeda candidate profile.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeId === "htichat" && (
                  <div className="rounded-[16px] border border-[#D7F7EC] bg-white p-5 shadow-[0_4px_16px_-2px_rgba(26,26,49,0.06)]">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                      <div className="space-y-2 border-b border-[#E9E9EC] pb-3 sm:col-span-5 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                        <p className="text-[12px] font-bold uppercase tracking-wider text-[#61616D]">
                          Shared Inbox
                        </p>
                        {[
                          { name: "Neha Jain", ch: "WhatsApp", active: true, msg: "Reschedule Thursday interview?" },
                          { name: "Arjun Mehta", ch: "Web chat", active: false, msg: "Need pricing walkthrough" },
                          { name: "Pooja Rao", ch: "WhatsApp", active: false, msg: "Shared GST registration copy" },
                        ].map((c) => (
                          <div
                            key={c.name}
                            className={`rounded-[10px] border p-2.5 ${
                              c.active
                                ? "border-[#6BD4B1] bg-[#D7F7EC]/45"
                                : "border-[#E9E9EC] bg-[#F9F9F9]"
                            }`}
                          >
                            <div className="flex items-center justify-between text-[12px]">
                              <span className="font-semibold text-[#1A1A31]">
                                {c.name}
                              </span>
                              <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#166534]">
                                {c.ch}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-[11px] text-[#515164]">
                              {c.msg}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col justify-between sm:col-span-7">
                        <div className="space-y-2.5">
                          <div className="rounded-[10px] bg-[#F4F4F5] p-3 text-[13px] text-[#1A1A31]">
                            Hi team, is it possible to move my screening interview to 2:30 PM tomorrow?
                          </div>
                          <div className="rounded-[10px] border border-[#6BD4B1] bg-[#D7F7EC]/50 p-3">
                            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#166534]">
                              <Sparkles size={12} /> AI Suggested Reply
                            </p>
                            <p className="mt-1 text-[13px] text-[#1A1A31]">
                              “Of course, Neha! I have updated your slot to 2:30 PM tomorrow and shared the calendar confirmation.”
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-2 rounded-[10px] border border-[#E9E9EC] bg-[#F9F9F9] px-3 py-2">
                          <span className="flex-1 text-[12px] text-[#61616D]">
                            Reply via WhatsApp...
                          </span>
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#1A1A31] text-white">
                            <Send size={13} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeId === "htiomni" && (
                  <div className="rounded-[16px] border border-[#FBE4BD] bg-white p-5 shadow-[0_4px_16px_-2px_rgba(26,26,49,0.06)]">
                    <div className="flex items-center justify-between border-b border-[#E9E9EC] pb-3.5">
                      <div>
                        <p className="text-[14px] font-bold text-[#1A1A31]">
                          Onboarding & Demo Follow-up Journey
                        </p>
                        <p className="text-[12px] text-[#61616D]">
                          WhatsApp, Email & SMS Sequence
                        </p>
                      </div>
                      <span className="rounded-[6px] bg-[#FDF1DE] px-2.5 py-1 text-[12px] font-semibold text-[#92400E]">
                        4 Channels Active
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-4">
                      {[
                        { label: "Trigger", sub: "Demo booked", icon: UserCheck, bg: "#F4F4F5" },
                        { label: "WhatsApp", sub: "Instant calendar link", icon: MessageSquare, bg: "#D7F7EC" },
                        { label: "Wait Rule", sub: "Wait 24 hours", icon: Clock, bg: "#FDF1DE" },
                        { label: "Email + SMS", sub: "Reminder 2h before", icon: Mail, bg: "#FFEBEF" },
                      ].map((step) => {
                        const Icon = step.icon;
                        return (
                          <div
                            key={step.label}
                            className="rounded-[12px] border border-[#E9E9EC] p-3.5"
                            style={{ backgroundColor: step.bg }}
                          >
                            <Icon size={16} className="text-[#1A1A31]" />
                            <p className="mt-2.5 text-[13px] font-bold text-[#1A1A31]">
                              {step.label}
                            </p>
                            <p className="mt-0.5 text-[12px] text-[#515164]">
                              {step.sub}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeId === "hticrm" && (
                  <div className="rounded-[16px] border border-[#E3E3EF] bg-white p-5 shadow-[0_4px_16px_-2px_rgba(26,26,49,0.06)]">
                    <div className="flex items-center justify-between border-b border-[#E9E9EC] pb-3.5">
                      <div>
                        <p className="text-[14px] font-bold text-[#1A1A31]">
                          Active B2B Sales Pipeline
                        </p>
                        <p className="text-[12px] text-[#61616D]">
                          Leads, Contacts & Scheduled Follow-ups
                        </p>
                      </div>
                      <span className="rounded-[6px] bg-[#E3E3EF] px-2.5 py-1 text-[12px] font-semibold text-[#1A1A31]">
                        3 Pipeline Stages
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        {
                          stage: "New Inquiry",
                          cards: [
                            { company: "Kaveri Logistics", note: "WhatsApp lead • 65 staff" },
                            { company: "Apex Staffing Co.", note: "HRVeda demo inquiry" },
                          ],
                        },
                        {
                          stage: "Discovery Call",
                          cards: [
                            { company: "Surya Textiles", note: "HTICall + Chat bundle" },
                          ],
                        },
                        {
                          stage: "Proposal Shared",
                          cards: [
                            { company: "Pragati Care", note: "Follow-up Fri 3:00 PM" },
                          ],
                        },
                      ].map((col) => (
                        <div
                          key={col.stage}
                          className="rounded-[12px] border border-[#E9E9EC] bg-[#F9F9F9] p-3"
                        >
                          <p className="text-[12px] font-bold text-[#1A1A31]">
                            {col.stage}
                          </p>
                          <div className="mt-2.5 space-y-2">
                            {col.cards.map((card) => (
                              <div
                                key={card.company}
                                className="rounded-[9px] border border-[#E9E9EC] bg-white p-2.5"
                              >
                                <p className="text-[13px] font-semibold text-[#1A1A31]">
                                  {card.company}
                                </p>
                                <p className="mt-1 flex items-center gap-1 text-[11px] text-[#61616D]">
                                  <Calendar size={11} /> {card.note}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </ContainerV2>
    </section>
  );
}
