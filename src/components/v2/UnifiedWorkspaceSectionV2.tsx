"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  LayoutGrid,
  Users,
  Settings,
  ToggleRight,
} from "lucide-react";
import {
  ContainerV2,
  SectionHeaderV2,
  HtiOneMarkV2,
  ProductIconV2,
} from "./ui/PrimitivesV2";
import { PRODUCTS_V2 } from "@/lib/tokens-v2";

export function UnifiedWorkspaceSectionV2() {
  const [enabledModules, setEnabledModules] = useState<Record<string, boolean>>({
    hrveda: true,
    hticall: true,
    htichat: true,
    htiomni: true,
    hticrm: true,
  });

  const toggleModule = (id: string) => {
    setEnabledModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeCount = Object.values(enabledModules).filter(Boolean).length;

  return (
    <section
      id="workspace"
      className="border-b border-[#E9E9EC] bg-[#F9F9F9] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <SectionHeaderV2
              eyebrow="SIMPLER BUSINESS MANAGEMENT"
              heading="One login. Everything connected."
              description="Access your products from one workspace and manage your team's tools through a shared administration experience."
            />

            <ul className="mt-7 space-y-3">
              {[
                "One login across all activated modules",
                "Shared administration console",
                "Connected product access for every team",
                "Flexible product selection as your business grows",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] text-[#1A1A31]"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#C60F35]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Realistic Administration Interface */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[20px] border border-[#D3D3D8] bg-white shadow-[0_12px_36px_-6px_rgba(26,26,49,0.08)]">
              {/* Top Console Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E9EC] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <HtiOneMarkV2 theme="light" size={26} />
                  <div>
                    <p className="text-[13px] font-bold text-[#1A1A31]">
                      Meridian Services · Admin Console
                    </p>
                    <p className="text-[11px] text-[#61616D]">
                      {activeCount} of 5 products active in workspace
                    </p>
                  </div>
                </div>
                <span className="rounded-[6px] bg-[#FFEBEF] px-2.5 py-1 text-[11px] font-semibold text-[#C60F35]">
                  Unified Workspace
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Admin Navigation Sidebar */}
                <div className="border-b border-[#E9E9EC] bg-[#F9F9F9] p-4 md:col-span-4 md:border-b-0 md:border-r">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#61616D]">
                    Administration
                  </p>
                  <div className="space-y-1">
                    {[
                      { label: "Available products", icon: LayoutGrid, active: true },
                      { label: "Team overview", icon: Users, active: false },
                      { label: "Workspace settings", icon: Settings, active: false },
                    ].map((nav) => {
                      const Icon = nav.icon;
                      return (
                        <div
                          key={nav.label}
                          className={`flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-[13px] font-medium ${
                            nav.active
                              ? "bg-white text-[#C60F35] border border-[#E9E9EC] shadow-[0_1px_2px_rgba(26,26,49,0.04)]"
                              : "text-[#515164]"
                          }`}
                        >
                          <Icon size={15} />
                          <span>{nav.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Team Overview Block */}
                  <div className="mt-5 rounded-[12px] border border-[#E9E9EC] bg-white p-3">
                    <p className="text-[11px] font-semibold uppercase text-[#61616D]">
                      Teams Connected
                    </p>
                    <div className="mt-2 space-y-1.5 text-[12px] text-[#1A1A31]">
                      <div className="flex justify-between">
                        <span>Recruitment Desk</span>
                        <span className="text-[#61616D]">HRVeda</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Customer Desk</span>
                        <span className="text-[#61616D]">Call + Chat</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Growth & Sales</span>
                        <span className="text-[#61616D]">Omni + CRM</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Switcher & Module Controls */}
                <div className="p-4 sm:p-5 md:col-span-8">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-[#61616D]">
                      Workspace Product Switcher
                    </p>
                    <span className="text-[11px] text-[#61616D]">
                      Toggle to preview suite flexibility
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {PRODUCTS_V2.map((prod) => {
                      const on = enabledModules[prod.id];
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => toggleModule(prod.id)}
                          className={`flex w-full items-center justify-between gap-3 rounded-[12px] border p-3 text-left transition-colors cursor-pointer ${
                            on
                              ? "border-[#E9E9EC] bg-white hover:border-[#D3D3D8]"
                              : "border-[#E9E9EC] bg-[#F4F4F5] opacity-70"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <ProductIconV2 productId={prod.id} size="sm" />
                            <div>
                              <p className="text-[14px] font-semibold text-[#1A1A31]">
                                {prod.name}
                              </p>
                              <p className="text-[12px] text-[#61616D]">
                                {prod.shortLabel}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[11px] font-semibold ${
                              on
                                ? "bg-[#D7F7EC] text-[#166534]"
                                : "bg-[#E9E9EC] text-[#515164]"
                            }`}
                          >
                            <ToggleRight size={13} />
                            {on ? "Enabled" : "Disabled"}
                          </span>
                        </button>
                      );
                    })}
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
