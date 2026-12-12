"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  Globe,
  Send,
  Sparkles,
  User,
  Building2,
} from "lucide-react";
import { ContainerV2, ButtonV2, ProductIconV2 } from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";

const THREADS = [
  {
    id: "neha",
    name: "Neha Jain",
    company: "Bluechip Staffing, Pune",
    channel: "WhatsApp",
    time: "2m ago",
    unread: true,
    messages: [
      {
        from: "customer",
        text: "Hello! Our hiring team wants to know if candidate profiles from HRVeda sync straight into WhatsApp alerts.",
        time: "11:18 AM",
      },
      {
        from: "agent",
        text: "Hi Neha, yes — once a candidate completes screening, your coordinators can trigger WhatsApp invites directly from the same profile.",
        time: "11:20 AM",
      },
      {
        from: "customer",
        text: "That helps a lot. Can our team connect our existing WhatsApp Business number during trial?",
        time: "11:22 AM",
      },
    ],
    aiSuggestion:
      "Yes, Neha! You can connect your verified WhatsApp Business number directly inside HTIChat settings or test with our walkthrough sandbox first.",
  },
  {
    id: "arjun",
    name: "Arjun Mehta",
    company: "MetroCare Logistics, Bengaluru",
    channel: "Website Chat",
    time: "14m ago",
    unread: false,
    messages: [
      {
        from: "customer",
        text: "We operate 3 support desks across Bengaluru and Pune. Do web chats and WhatsApp land in one shared queue?",
        time: "10:55 AM",
      },
    ],
    aiSuggestion:
      "Yes, Arjun — both website chat and WhatsApp arrive in the same HTIChat shared inbox with team assignment and status filters.",
  },
] as const;

export function HtiChatSectionV2() {
  const [activeId, setActiveId] = useState<string>("neha");
  const [composerText, setComposerText] = useState("");
  const { openModal } = useActionModalV2();

  const thread = THREADS.find((t) => t.id === activeId) ?? THREADS[0];

  return (
    <section
      id="htichat"
      className="border-b border-[#E9E9EC] bg-white py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        {/* Open Editorial Intro Row */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-2.5">
              <ProductIconV2 productId="htichat" size="md" />
              <span className="v2-eyebrow text-[#166534]">
                HTICHAT · CUSTOMER COMMUNICATION
              </span>
            </div>
            <h2 className="v2-h2 text-[#1A1A31]">
              Keep every customer conversation connected.
            </h2>
            <p className="v2-body-lg mt-4 text-[#515164]">
              Bring WhatsApp and website conversations into one inbox, helping your team manage messages and respond more efficiently.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:items-end">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:max-w-[520px]">
              {[
                "Unified conversation inbox",
                "WhatsApp and website chat",
                "AI-assisted replies",
                "Shared conversation management",
              ].map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2 text-[14px] font-medium text-[#1A1A31]"
                >
                  <CheckCircle2 size={16} className="shrink-0 text-[#42B891]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            <div>
              <ButtonV2
                variant="secondary"
                size="md"
                withArrow
                onClick={() => openModal("start-free", "htichat")}
              >
                Explore HTIChat
              </ButtonV2>
            </div>
          </div>
        </div>

        {/* Full-Width High-Fidelity Shared Inbox Interface */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-[#D3D3D8] bg-white shadow-[0_12px_36px_-6px_rgba(26,26,49,0.08)]">
          {/* App Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E9EC] bg-[#F9F9F9] px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[#1A1A31]">
                HTIChat · Shared Team Inbox
              </span>
              <span className="rounded-[6px] bg-[#D7F7EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#166534]">
                WhatsApp + Web Chat Active
              </span>
            </div>
            <span className="text-[12px] text-[#61616D]">
              All conversations · Assigned to Support Desk
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Column 1: Conversation Sidebar */}
            <div className="border-b border-[#E9E9EC] p-4 lg:col-span-3 lg:border-b-0 lg:border-r">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#61616D]">
                Open Threads (2)
              </p>
              <div className="space-y-2">
                {THREADS.map((item) => {
                  const isActive = item.id === thread.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveId(item.id);
                        setComposerText("");
                      }}
                      className={`w-full rounded-[12px] border p-3 text-left transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#42B891] bg-[#D7F7EC]/40"
                          : "border-[#E9E9EC] bg-white hover:bg-[#F9F9F9]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-bold text-[#1A1A31]">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-[#61616D]">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#61616D]">
                        {item.company}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 rounded-[5px] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#1A1A31] border border-[#E9E9EC]">
                          {item.channel === "WhatsApp" ? (
                            <MessageCircle size={10} className="text-[#02D648]" />
                          ) : (
                            <Globe size={10} className="text-[#07A2AD]" />
                          )}
                          {item.channel}
                        </span>
                        {item.unread && (
                          <span className="h-2 w-2 rounded-full bg-[#FF355E]" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Message History + AI Draft + Composer */}
            <div className="flex flex-col justify-between border-b border-[#E9E9EC] p-5 lg:col-span-6 lg:border-b-0 lg:border-r">
              <div className="space-y-3">
                {thread.messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${
                      msg.from === "agent" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-[12px] px-4 py-2.5 text-[13px] leading-[20px] ${
                        msg.from === "agent"
                          ? "bg-[#1A1A31] text-white"
                          : "border border-[#E9E9EC] bg-[#F4F4F5] text-[#1A1A31]"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 text-[10px] text-[#61616D]">
                      {msg.from === "agent" ? "Team Member" : thread.name} ·{" "}
                      {msg.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* AI-Assisted Reply Card */}
              <div className="mt-5 rounded-[12px] border border-[#99EED2] bg-[#D7F7EC]/45 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#166534]">
                    <Sparkles size={13} /> AI-Suggested Response
                  </span>
                  <button
                    type="button"
                    onClick={() => setComposerText(thread.aiSuggestion)}
                    className="rounded-[6px] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1A1A31] border border-[#D3D3D8] hover:border-[#1A1A31] cursor-pointer"
                  >
                    Insert draft
                  </button>
                </div>
                <p className="mt-1.5 text-[12px] leading-[18px] text-[#1A1A31]">
                  {thread.aiSuggestion}
                </p>
              </div>

              {/* Composer */}
              <div className="mt-3 flex items-center gap-2 rounded-[10px] border border-[#D3D3D8] bg-white px-3 py-2">
                <input
                  type="text"
                  value={composerText}
                  onChange={(e) => setComposerText(e.target.value)}
                  placeholder={`Reply to ${thread.name} via ${thread.channel}...`}
                  aria-label="Message reply composer"
                  className="flex-1 bg-transparent text-[13px] text-[#1A1A31] placeholder:text-[#7C7C8B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setComposerText("")}
                  aria-label="Send message"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#C60F35] text-white hover:bg-[#A80D2D] cursor-pointer"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>

            {/* Column 3: Customer Context Panel */}
            <div className="bg-[#F9F9F9] p-5 lg:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#61616D]">
                Customer Profile
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1A31] text-white">
                  <User size={16} />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-[#1A1A31]">
                    {thread.name}
                  </p>
                  <p className="text-[12px] text-[#61616D]">{thread.channel}</p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-[#E9E9EC] pt-4 text-[12px]">
                <div className="flex items-start gap-2">
                  <Building2 size={14} className="mt-0.5 text-[#61616D]" />
                  <div>
                    <p className="font-medium text-[#1A1A31]">{thread.company}</p>
                    <p className="text-[#61616D]">Linked in HTICRM</p>
                  </div>
                </div>
                <div className="rounded-[10px] border border-[#E9E9EC] bg-white p-3">
                  <p className="text-[11px] font-semibold text-[#61616D]">
                    Shared Context
                  </p>
                  <p className="mt-1 text-[12px] text-[#1A1A31]">
                    Full chat transcript and past HTICall notes appear here automatically for every agent.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
