"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  PhoneCall,
  Play,
  Pause,
  Volume2,
  Bot,
  Clock,
} from "lucide-react";
import { ContainerV2, ButtonV2, ProductIconV2 } from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";

export function HtiCallSectionV2() {
  const [playing, setPlaying] = useState(false);
  const { openModal } = useActionModalV2();

  return (
    <section
      id="hticall"
      className="border-b border-[#E9E9EC] bg-[#F0F8F8] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Visual Split: Customer Support / BPO Photography + Layered Calling UI (58%) */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              {/* Photography Panel */}
              <div className="overflow-hidden rounded-[18px] border border-[#CDECEF] bg-white sm:col-span-5">
                <div className="relative h-[260px] sm:h-full sm:min-h-[380px]">
                  <img
                    src="/assets/images/audience-support.jpg"
                    alt="Customer operations and support specialists on business calls"
                    className="hti-photo-grade h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1A1A31]/65 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#07A2AD] px-2.5 py-1 text-[11px] font-semibold">
                      <Bot size={12} /> AI Voice + Team Calling
                    </span>
                    <p className="mt-1.5 text-[12px] text-white/90">
                      Every call recording stays linked to the right contact or candidate.
                    </p>
                  </div>
                </div>
              </div>

              {/* Live HTICall Interface Card */}
              <div className="flex flex-col justify-between rounded-[18px] border border-[#CDECEF] bg-white p-5 shadow-[0_8px_24px_-4px_rgba(26,26,49,0.08)] sm:col-span-7">
                <div>
                  {/* Caller Header */}
                  <div className="flex items-start justify-between gap-2 border-b border-[#E9E9EC] pb-3.5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E6F6F7] text-[#007C85]">
                        <PhoneCall size={18} />
                      </span>
                      <div>
                        <p className="text-[14px] font-bold text-[#1A1A31]">
                          Siddharth Menon
                        </p>
                        <p className="text-[12px] text-[#61616D]">
                          Candidate screening call · +91 98451 •••••
                        </p>
                      </div>
                    </div>
                    <span className="rounded-[6px] bg-[#E6F6F7] px-2.5 py-1 text-[11px] font-semibold text-[#007C85]">
                      Completed
                    </span>
                  </div>

                  {/* Interactive Audio Waveform & Recording Playback */}
                  <div className="mt-4 rounded-[12px] border border-[#CDECEF] bg-[#F0F8F8] p-4">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#007C85]">
                        <Volume2 size={14} /> Screening Recording
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#515164]">
                        <Clock size={12} /> 02:14 / 03:40
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setPlaying((v) => !v)}
                        aria-label={playing ? "Pause call playback" : "Play call playback"}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#07A2AD] text-white transition-colors hover:bg-[#007C85] cursor-pointer"
                      >
                        {playing ? <Pause size={16} /> : <Play size={16} />}
                      </button>

                      <div className="flex h-9 flex-1 items-center gap-1">
                        {[30, 58, 86, 44, 72, 92, 50, 68, 82, 36, 76, 88, 52, 64, 42, 70].map(
                          (bar, idx) => (
                            <span
                              key={idx}
                              className={`flex-1 rounded-full transition-all duration-300 ${
                                playing && idx < 10
                                  ? "bg-[#007C85]"
                                  : "bg-[#07A2AD]/60"
                              }`}
                              style={{
                                height: `${playing ? Math.min(100, bar + 10) : bar}%`,
                              }}
                            />
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Recent Call History List */}
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#61616D]">
                      Recent Workspace Call Log
                    </p>
                    <div className="mt-2 space-y-2">
                      {[
                        {
                          title: "AI Screening · Customer Support Role",
                          meta: "Questions answered · Ready for HR review",
                          time: "10:42 AM",
                        },
                        {
                          title: "Inbound Customer Inquiry · Support Desk",
                          meta: "Assigned to Neha S. · Recording saved",
                          time: "09:15 AM",
                        },
                      ].map((log) => (
                        <div
                          key={log.title}
                          className="flex items-center justify-between gap-2 rounded-[10px] border border-[#E9E9EC] bg-[#F9F9F9] px-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-semibold text-[#1A1A31]">
                              {log.title}
                            </p>
                            <p className="truncate text-[11px] text-[#61616D]">
                              {log.meta}
                            </p>
                          </div>
                          <span className="shrink-0 text-[11px] font-medium text-[#515164]">
                            {log.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy Column (42%) */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="mb-4 flex items-center gap-2.5">
              <ProductIconV2 productId="hticall" size="md" />
              <span className="v2-eyebrow text-[#007C85]">
                HTICALL · BUSINESS CALLING
              </span>
            </div>

            <h2 className="v2-h2 text-[#1A1A31]">
              Make every business conversation count.
            </h2>

            <p className="v2-body-lg mt-4 text-[#515164]">
              Manage business calls, review recordings and use AI voice agents to support repetitive calling activities.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                "Business call management",
                "Call recording",
                "AI voice agents",
                "Candidate screening calls",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] text-[#1A1A31]"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#07A2AD]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ButtonV2
                variant="secondary"
                size="md"
                withArrow
                onClick={() => openModal("start-free", "hticall")}
              >
                Explore HTICall
              </ButtonV2>
            </div>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
