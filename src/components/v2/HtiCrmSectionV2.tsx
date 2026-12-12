"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Calendar,
  Building2,
  UserCheck,
  MessageSquare,
  Phone,
} from "lucide-react";
import { ContainerV2, ButtonV2, ProductIconV2 } from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";

const CRM_LEADS = [
  {
    id: "kaveri",
    company: "Kaveri Logistics Pvt. Ltd.",
    contact: "Suresh Nair",
    stage: "New Lead",
    source: "HTIChat WhatsApp",
    followUp: "Call tomorrow · 11:00 AM",
    owner: "Aditi R.",
    activity: "Asked about multi-branch calling & WhatsApp shared inbox.",
  },
  {
    id: "apex",
    company: "Apex Staffing Solutions",
    contact: "Pooja Kulkarni",
    stage: "Qualified",
    source: "HTICall Inbound",
    followUp: "Product walkthrough · Thu 3:00 PM",
    owner: "Rajesh V.",
    activity: "Interested in HRVeda AI screening paired with candidate calling.",
  },
  {
    id: "surya",
    company: "Surya Textiles & Exports",
    contact: "Deepak Agarwal",
    stage: "Follow-up Scheduled",
    source: "Website Form",
    followUp: "Send suite quote · Fri 10:30 AM",
    owner: "Aditi R.",
    activity: "Requested combined workspace demo for HR and customer sales desk.",
  },
] as const;

export function HtiCrmSectionV2() {
  const [selectedLeadId, setSelectedLeadId] = useState<string>("apex");
  const { openModal } = useActionModalV2();
  const activeLead =
    CRM_LEADS.find((l) => l.id === selectedLeadId) ?? CRM_LEADS[0];

  return (
    <section
      id="hticrm"
      className="border-b border-[#E9E9EC] bg-white py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Detailed HTICRM Dashboard Preview (58%) */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="rounded-[20px] border border-[#E3E3EF] bg-[#E3E3EF]/55 p-4 sm:p-5 shadow-[0_12px_36px_-6px_rgba(26,26,49,0.08)]">
              <div className="overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white">
                {/* CRM Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E9EC] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-[14px] text-[#1A1A31]">
                      HTICRM · Pipeline & Follow-ups
                    </span>
                    <span className="rounded-[6px] bg-[#E3E3EF] px-2 py-0.5 text-[11px] font-semibold text-[#1A1A31]">
                      B2B Contacts
                    </span>
                  </div>
                  <span className="text-[12px] text-[#61616D]">
                    3 active pipeline stages
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Pipeline Columns / Lead Cards */}
                  <div className="border-b border-[#E9E9EC] p-4 md:col-span-7 md:border-b-0 md:border-r">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#61616D]">
                      Active Leads
                    </p>
                    <div className="space-y-2.5">
                      {CRM_LEADS.map((lead) => {
                        const active = lead.id === activeLead.id;
                        return (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => setSelectedLeadId(lead.id)}
                            className={`w-full rounded-[12px] border p-3.5 text-left transition-colors cursor-pointer ${
                              active
                                ? "border-[#1A1A31] bg-[#E3E3EF]/40"
                                : "border-[#E9E9EC] bg-[#F9F9F9] hover:bg-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-bold text-[#1A1A31]">
                                {lead.company}
                              </span>
                              <span className="rounded-[5px] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1A1A31] border border-[#D3D3D8]">
                                {lead.stage}
                              </span>
                            </div>
                            <p className="mt-1 text-[12px] text-[#515164]">
                              Contact: {lead.contact} · {lead.source}
                            </p>
                            <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#C60F35]">
                              <Calendar size={11} /> {lead.followUp}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Contact Details & Activity */}
                  <div className="bg-[#F9F9F9] p-4 md:col-span-5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] bg-[#1A1A31] text-white">
                        <Building2 size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-bold text-[#1A1A31]">
                          {activeLead.company}
                        </p>
                        <p className="text-[11px] text-[#61616D]">
                          Owner: {activeLead.owner}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="rounded-[10px] border border-[#E9E9EC] bg-white p-3">
                        <p className="text-[11px] font-semibold uppercase text-[#61616D]">
                          Next Follow-up
                        </p>
                        <p className="mt-1 text-[12px] font-semibold text-[#1A1A31]">
                          {activeLead.followUp}
                        </p>
                      </div>

                      <div className="rounded-[10px] border border-[#E9E9EC] bg-white p-3">
                        <p className="text-[11px] font-semibold uppercase text-[#61616D]">
                          Connected Customer Activity
                        </p>
                        <p className="mt-1 text-[12px] leading-[18px] text-[#515164]">
                          {activeLead.activity}
                        </p>
                        <div className="mt-2.5 flex items-center gap-2 text-[11px] font-medium text-[#1A1A31]">
                          <span className="inline-flex items-center gap-1 rounded bg-[#E6F6F7] px-2 py-0.5 text-[#007C85]">
                            <Phone size={10} /> Call log
                          </span>
                          <span className="inline-flex items-center gap-1 rounded bg-[#D7F7EC] px-2 py-0.5 text-[#166534]">
                            <MessageSquare size={10} /> WhatsApp synced
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] text-[#61616D]">
                        <UserCheck size={12} /> Primary contact: {activeLead.contact}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy Column (42%) */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="mb-4 flex items-center gap-2.5">
              <ProductIconV2 productId="hticrm" size="md" />
              <span className="v2-eyebrow text-[#1A1A31]">
                HTICRM · CUSTOMER RELATIONSHIP MANAGEMENT
              </span>
            </div>

            <h2 className="v2-h2 text-[#1A1A31]">
              Keep your customers, leads and follow-ups organised.
            </h2>

            <p className="v2-body-lg mt-4 text-[#515164]">
              Manage customer information, track opportunities and keep your sales activities connected in one workspace.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                "Contact management",
                "Lead management",
                "Sales pipeline",
                "Customer follow-ups",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] text-[#1A1A31]"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#1A1A31]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ButtonV2
                variant="primary"
                size="md"
                withArrow
                onClick={() => openModal("start-free", "hticrm")}
              >
                Explore HTICRM
              </ButtonV2>
            </div>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
