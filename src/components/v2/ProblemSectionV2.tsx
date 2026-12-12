"use client";

import React from "react";
import {
  FileSpreadsheet,
  PhoneOff,
  MessageSquareDashed,
  CopyX,
  ArrowRight,
  Check,
  Layers,
} from "lucide-react";
import {
  ContainerV2,
  SectionHeaderV2,
  ProductIconV2,
} from "./ui/PrimitivesV2";
import { PRODUCTS_V2 } from "@/lib/tokens-v2";

const DISCONNECTED_STEPS = [
  {
    tool: "Job Portals",
    issue: "Resumes downloaded to local folders",
    icon: CopyX,
  },
  {
    tool: "Spreadsheets",
    issue: "Candidate statuses typed manually across sheets",
    icon: FileSpreadsheet,
  },
  {
    tool: "Calling Apps",
    issue: "Call notes missing from applicant records",
    icon: PhoneOff,
  },
  {
    tool: "Personal WhatsApp",
    issue: "Follow-ups lost in individual chat threads",
    icon: MessageSquareDashed,
  },
] as const;

const OUTCOME_PILLARS = [
  {
    title: "Less switching between applications",
    detail:
      "Recruiters, support executives, and sales coordinators work from one shared tab rather than five disconnected browser windows.",
  },
  {
    title: "Less repetitive manual work",
    detail:
      "Candidate profiles, screening call recordings, and customer conversations update in one record without copy-pasting spreadsheets.",
  },
  {
    title: "Better visibility across teams",
    detail:
      "Business owners and team leads can review hiring status, call handoffs, and open customer inquiries in one place.",
  },
] as const;

export function ProblemSectionV2() {
  return (
    <section className="border-b border-[#E9E9EC] bg-[#F9F9F9] py-16 md:py-24 lg:py-28">
      <ContainerV2>
        <SectionHeaderV2
          eyebrow="THE CHALLENGE"
          heading="Your business shouldn't depend on disconnected tools."
          description="Recruitment, calls, customer conversations and follow-ups often happen across different applications. This creates extra manual work and makes it harder for teams to stay connected."
        />

        {/* Editorial Before & After Comparison Composition */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* BEFORE: Fragmented Operations */}
          <div className="rounded-[20px] border border-[#D3D3D8] bg-white p-6 md:p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#E9E9EC] pb-4">
              <span className="text-[13px] font-semibold uppercase tracking-wider text-[#61616D]">
                Before HTI One
              </span>
              <span className="rounded-[6px] bg-[#F4F4F5] px-2.5 py-1 text-[12px] font-medium text-[#515164]">
                Fragmented stack
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {DISCONNECTED_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.tool}
                    className="relative flex items-start gap-3.5 rounded-[12px] border border-dashed border-[#D3D3D8] bg-[#F9F9F9] p-3.5"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#E9E9EC] bg-white text-[#61616D]">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-semibold text-[#1A1A31]">
                        {item.tool}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#61616D]">
                        {item.issue}
                      </p>
                    </div>
                    {idx < DISCONNECTED_STEPS.length - 1 && (
                      <span className="shrink-0 rounded-[6px] bg-[#FFEBEF] px-2 py-0.5 text-[11px] font-medium text-[#B91C1C]">
                        Manual re-entry
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Middle Visual Connector Arrow on Desktop */}
          <div className="hidden items-center justify-center lg:col-span-1 lg:flex">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D3D3D8] bg-white text-[#C60F35] shadow-[0_2px_8px_rgba(26,26,49,0.06)]">
              <ArrowRight size={20} />
            </div>
          </div>

          {/* AFTER: Unified HTI One Workspace */}
          <div className="rounded-[20px] border border-[#1A1A31]/15 bg-white p-6 shadow-[0_8px_24px_-4px_rgba(26,26,49,0.08)] md:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#E9E9EC] pb-4">
              <div className="flex items-center gap-2">
                <Layers size={16} className="text-[#C60F35]" />
                <span className="text-[13px] font-semibold uppercase tracking-wider text-[#1A1A31]">
                  With HTI One
                </span>
              </div>
              <span className="rounded-[6px] bg-[#FFEBEF] px-2.5 py-1 text-[12px] font-semibold text-[#C60F35]">
                One shared workspace
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {PRODUCTS_V2.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="flex items-center justify-between gap-3 rounded-[12px] border border-[#E9E9EC] bg-[#F9F9F9] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <ProductIconV2 productId={prod.id} size="sm" />
                    <div>
                      <p className="text-[14px] font-semibold text-[#1A1A31]">
                        {prod.name}{" "}
                        <span className="font-normal text-[#61616D]">
                          · {prod.category}
                        </span>
                      </p>
                      <p className="text-[12px] text-[#515164]">
                        {prod.shortLabel}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-[6px] bg-[#D7F7EC] px-2 py-0.5 text-[11px] font-semibold text-[#166534]">
                    <Check size={12} /> Synced {idx < 4 ? "→" : ""}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[12px] bg-[#1A1A31] px-4 py-3 text-[13px] text-[#E3E3EF]">
              Every candidate record, call recording, WhatsApp thread, campaign touchpoint, and customer lead connects automatically under one login.
            </div>
          </div>
        </div>

        {/* Open Editorial Pillars (No repetitive boxy icon cards) */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E9E9EC] pt-10 md:grid-cols-3">
          {OUTCOME_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-2">
              <div className="h-[3px] w-10 rounded-full bg-[#FF355E]" />
              <h3 className="v2-h5 text-[#1A1A31]">{pillar.title}</h3>
              <p className="v2-body-sm text-[#515164]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </ContainerV2>
    </section>
  );
}
