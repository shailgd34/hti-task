"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Zap,
  MessageCircle,
  Mail,
  Clock,
  Smartphone,
  ArrowRight,
} from "lucide-react";
import { ContainerV2, ButtonV2, ProductIconV2 } from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";

const JOURNEY_NODES = [
  {
    id: "trigger",
    step: "Step 01",
    title: "Campaign trigger",
    channel: "Website / CRM Event",
    summary: "New business inquiry or shortlisted applicant enters the journey automatically.",
    detail: "Reads contact channel preference and company segment directly from HTICRM.",
    bg: "#F4F4F5",
    border: "#D3D3D8",
    icon: Zap,
  },
  {
    id: "whatsapp",
    step: "Step 02",
    title: "WhatsApp message",
    channel: "WhatsApp",
    summary: "Send a personalised welcome brochure or interview confirmation on WhatsApp.",
    detail: "Pre-approved message template includes recipient name and direct booking link.",
    bg: "#D7F7EC",
    border: "#6BD4B1",
    icon: MessageCircle,
  },
  {
    id: "email",
    step: "Step 03",
    title: "Email communication",
    channel: "Email",
    summary: "Deliver product overview deck or joining checklist cleanly via email.",
    detail: "Keeps visual formatting consistent across desktop and mobile email clients.",
    bg: "#FFEBEF",
    border: "#FFAEBF",
    icon: Mail,
  },
  {
    id: "wait",
    step: "Step 04",
    title: "Wait condition",
    channel: "Timing Rule",
    summary: "Wait 1 business day and check if the customer has replied in HTIChat.",
    detail: "Skips follow-up steps automatically if a human coordinator has already replied.",
    bg: "#FDF1DE",
    border: "#FFC155",
    icon: Clock,
  },
  {
    id: "sms",
    step: "Step 05",
    title: "SMS follow-up",
    channel: "SMS & App Alert",
    summary: "Send a polite SMS reminder when WhatsApp is offline or unread.",
    detail: "Ensures time-sensitive reminders reach customers reliably across regions.",
    bg: "#E3E3EF",
    border: "#D2D9F9",
    icon: Smartphone,
  },
] as const;

export function HtiOmniSectionV2() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("trigger");
  const { openModal } = useActionModalV2();
  const activeNode =
    JOURNEY_NODES.find((n) => n.id === selectedNodeId) ?? JOURNEY_NODES[0];

  return (
    <section
      id="htiomni"
      className="border-b border-[#E9E9EC] bg-[#FEF8EE] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        {/* Top Editorial Heading Area (distinct horizontal composition) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <div className="mb-4 flex items-center gap-2.5">
              <ProductIconV2 productId="htiomni" size="md" />
              <span className="v2-eyebrow text-[#92400E]">
                HTIOMNI · MULTICHANNEL CAMPAIGNS
              </span>
            </div>
            <h2 className="v2-h2 text-[#1A1A31]">
              Reach your customers through the right channels.
            </h2>
            <p className="v2-body-lg mt-4 text-[#515164]">
              Create campaigns and customer journeys across WhatsApp, SMS, email and app notifications.
            </p>
          </div>

          <ButtonV2
            variant="secondary"
            size="md"
            withArrow
            onClick={() => openModal("start-free", "htiomni")}
            className="shrink-0 self-start lg:self-auto"
          >
            Explore HTIOmni
          </ButtonV2>
        </div>

        {/* Concise Feature Highlights Strip */}
        <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 border-y border-[#FBE4BD] py-4">
          {[
            "Multichannel campaigns",
            "Automated customer journeys",
            "Consistent customer communication",
            "Campaign management",
          ].map((hl) => (
            <span
              key={hl}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1A1A31]"
            >
              <CheckCircle2 size={15} className="text-[#92400E]" />
              {hl}
            </span>
          ))}
        </div>

        {/* Large Horizontal Visual Customer Journey Builder */}
        <div className="mt-10 rounded-[20px] border border-[#FBE4BD] bg-white p-5 sm:p-8 shadow-[0_12px_36px_-6px_rgba(26,26,49,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5">
            <div>
              <p className="text-[14px] font-bold text-[#1A1A31]">
                Visual Journey Builder · Inbound Customer Welcome & Follow-up
              </p>
              <p className="text-[12px] text-[#61616D]">
                Click any node below to inspect how HTIOmni coordinates channels without technical setup.
              </p>
            </div>
            <span className="rounded-[6px] bg-[#FDF1DE] px-2.5 py-1 text-[12px] font-semibold text-[#92400E]">
              WhatsApp · Email · SMS · Notifications
            </span>
          </div>

          {/* Horizontal Connected Nodes */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
            {JOURNEY_NODES.map((node, index) => {
              const Icon = node.icon;
              const isSelected = node.id === activeNode.id;
              return (
                <div key={node.id} className="relative flex items-stretch">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`flex w-full flex-col justify-between rounded-[14px] border p-4 text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-[#1A1A31] shadow-[0_4px_16px_-2px_rgba(26,26,49,0.10)]"
                        : "hover:-translate-y-0.5"
                    }`}
                    style={{
                      backgroundColor: node.bg,
                      borderColor: isSelected ? "#1A1A31" : node.border,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#515164]">
                          {node.step}
                        </span>
                        <Icon size={16} className="text-[#1A1A31]" />
                      </div>
                      <p className="mt-3 font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[#1A1A31]">
                        {node.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-[17px] text-[#515164]">
                        {node.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-block rounded-[6px] bg-white/85 px-2 py-0.5 text-[11px] font-semibold text-[#1A1A31]">
                      {node.channel}
                    </span>
                  </button>

                  {index < JOURNEY_NODES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden items-center justify-center pl-1 text-[#7C7C8B] md:flex"
                    >
                      <ArrowRight size={14} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Selected Node Detail Inspection Strip */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E9E9EC] bg-[#F9F9F9] px-4 py-3.5">
            <div>
              <p className="text-[13px] font-bold text-[#1A1A31]">
                {activeNode.step}: {activeNode.title} ({activeNode.channel})
              </p>
              <p className="mt-0.5 text-[13px] text-[#515164]">
                {activeNode.detail}
              </p>
            </div>
            <span className="text-[12px] font-medium text-[#61616D]">
              Conceptual journey preview
            </span>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
