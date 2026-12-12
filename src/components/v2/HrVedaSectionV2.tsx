"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  FileText,
  Briefcase,
  Building2,
  Search,
  Sparkles,
} from "lucide-react";
import { ContainerV2, ButtonV2, ProductIconV2 } from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";

const CANDIDATES = [
  {
    id: "ananya",
    name: "Ananya Deshmukh",
    role: "Recruitment Coordinator",
    location: "Pune",
    experience: "4 years • IT & Non-IT Hiring",
    stage: "AI Screened",
    resumeSummary:
      "Handled full-cycle hiring pipelines, vendor coordination across client accounts, and structured candidate shortlisting.",
    skills: ["Applicant Tracking", "Client Coordination", "Boolean Sourcing"],
  },
  {
    id: "karthik",
    name: "Karthik Subramanian",
    role: "HR Operations Executive",
    location: "Chennai",
    experience: "5 years • Manufacturing & BPO",
    stage: "Shortlisted",
    resumeSummary:
      "Managed regional job openings, panel scheduling, and onboarding documentation for 180+ employees.",
    skills: ["Onboarding", "Panel Scheduling", "Offer Workflows"],
  },
  {
    id: "ritika",
    name: "Ritika Malhotra",
    role: "Talent Acquisition Specialist",
    location: "Gurugram",
    experience: "3 years • SaaS & Inside Sales",
    stage: "Vendor Submitted",
    resumeSummary:
      "Screened inbound applications for growing customer support and inside-sales teams.",
    skills: ["Volume Screening", "Voice Pre-checks", "Pipeline Reporting"],
  },
] as const;

export function HrVedaSectionV2() {
  const [selectedId, setSelectedId] = useState<string>("ananya");
  const { openModal } = useActionModalV2();
  const selected = CANDIDATES.find((c) => c.id === selectedId) ?? CANDIDATES[0];

  return (
    <section
      id="hrveda"
      className="border-b border-[#E9E9EC] bg-white py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column (42%) */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-2.5">
              <ProductIconV2 productId="hrveda" size="md" />
              <span className="v2-eyebrow text-[#C60F35]">
                HRVEDA · RECRUITMENT & HIRING
              </span>
            </div>

            <h2 className="v2-h2 text-[#1A1A31]">
              Find the right people, without the repetitive work.
            </h2>

            <p className="v2-body-lg mt-4 text-[#515164]">
              Manage job openings, review applications and organise your recruitment process from one workspace.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                "Manage candidates and job openings",
                "Screen resumes with AI assistance",
                "Track candidates through hiring stages",
                "Manage client and vendor relationships",
              ].map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[15px] text-[#1A1A31]"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#C60F35]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ButtonV2
                variant="primary"
                size="md"
                withArrow
                onClick={() => openModal("start-free", "hrveda")}
              >
                Explore HRVeda
              </ButtonV2>
            </div>
          </div>

          {/* Right Detailed HRVeda Product Interface (58%) */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[20px] border border-[#E9E9EC] bg-[#FAF2F4] p-4 sm:p-5 shadow-[0_12px_36px_-6px_rgba(26,26,49,0.08)]">
              <div className="overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white">
                {/* Top App Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E9EC] px-4 py-3">
                  <div className="flex items-center gap-4 text-[13px]">
                    <span className="font-bold text-[#1A1A31]">HRVeda</span>
                    <span className="rounded-[6px] bg-[#FFEBEF] px-2.5 py-1 text-[12px] font-semibold text-[#C60F35]">
                      Candidates
                    </span>
                    <span className="hidden text-[#61616D] sm:inline">
                      Job Openings (6)
                    </span>
                    <span className="hidden text-[#61616D] sm:inline">
                      Client & Vendor Portals
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#E9E9EC] bg-[#F9F9F9] px-2.5 py-1 text-[12px] text-[#61616D]">
                    <Search size={12} /> Filter applicants
                  </div>
                </div>

                {/* Inner 2-Pane ATS Split: Job/Candidate List + Candidate Profile */}
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Candidate & Openings List */}
                  <div className="border-b border-[#E9E9EC] p-4 md:col-span-6 md:border-b-0 md:border-r">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#61616D]">
                        <Briefcase size={13} /> Open Requisitions · 3 Active
                      </span>
                      <span className="text-[11px] font-medium text-[#C60F35]">
                        Select to inspect
                      </span>
                    </div>

                    <div className="space-y-2">
                      {CANDIDATES.map((cand) => {
                        const active = cand.id === selected.id;
                        return (
                          <button
                            key={cand.id}
                            type="button"
                            onClick={() => setSelectedId(cand.id)}
                            className={`w-full rounded-[10px] border p-3 text-left transition-colors cursor-pointer ${
                              active
                                ? "border-[#C60F35] bg-[#FAF2F4]"
                                : "border-[#E9E9EC] bg-[#F9F9F9] hover:bg-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-semibold text-[#1A1A31]">
                                {cand.name}
                              </span>
                              <span className="rounded-[5px] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#C60F35] border border-[#FFD7DF]">
                                {cand.stage}
                              </span>
                            </div>
                            <p className="mt-1 text-[12px] text-[#515164]">
                              {cand.role} · {cand.location}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Client & Vendor Portal Mini Status Bar */}
                    <div className="mt-3 flex items-center justify-between rounded-[8px] border border-[#E9E9EC] bg-[#F9F9F9] px-3 py-2 text-[11px] text-[#515164]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#1A1A31]">
                        <Building2 size={12} className="text-[#C60F35]" /> Vendor Portal
                      </span>
                      <span>2 client approvals pending</span>
                    </div>
                  </div>

                  {/* Selected Candidate Profile & AI Resume Screening */}
                  <div className="p-4 md:col-span-6">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[15px] font-bold text-[#1A1A31]">
                          {selected.name}
                        </p>
                        <p className="text-[12px] text-[#61616D]">
                          {selected.experience}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-[6px] bg-[#D7F7EC] px-2 py-0.5 text-[11px] font-semibold text-[#166534]">
                        <FileText size={11} /> Resume.pdf
                      </span>
                    </div>

                    <div className="mt-4 rounded-[10px] border border-[#FFD7DF] bg-[#FFEBEF]/60 p-3.5">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#C60F35]">
                        <Sparkles size={12} /> AI Resume Screening Notes
                      </p>
                      <p className="mt-1.5 text-[12px] leading-[18px] text-[#1A1A31]">
                        {selected.resumeSummary}
                      </p>
                    </div>

                    <div className="mt-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#61616D]">
                        Verified Skills
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selected.skills.map((sk) => (
                          <span
                            key={sk}
                            className="rounded-[6px] border border-[#E9E9EC] bg-[#F9F9F9] px-2.5 py-1 text-[11px] font-medium text-[#1A1A31]"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E9E9EC] pt-3 text-[12px]">
                      <span className="text-[#61616D]">
                        Illustrative candidate profile
                      </span>
                      <span className="font-semibold text-[#C60F35]">
                        Ready for HTICall →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
