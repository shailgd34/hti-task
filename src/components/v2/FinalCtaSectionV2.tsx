"use client";

import React from "react";
import {
  ContainerV2,
  ButtonV2,
  HtiOneMarkV2,
  ProductIconV2,
} from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";
import { PRODUCTS_V2 } from "@/lib/tokens-v2";

export function FinalCtaSectionV2() {
  const { openModal } = useActionModalV2();

  return (
    <section className="relative overflow-hidden bg-[#1A1A31] py-16 text-white md:py-24 lg:py-28">
      <ContainerV2>
        <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-[#121226] p-8 md:p-12 lg:p-16">
          {/* Restrained Brand Gradient Top Hairline Bar (Gradient/Brand/Horizontal) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-0 h-[3px]"
            style={{
              background: "linear-gradient(90deg, #F9D69B, #E51943, #D2D9F9)",
            }}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Conversion Actions */}
            <div className="lg:col-span-7">
              <p className="v2-eyebrow text-[#FFD7DF]">
                GET STARTED WITH HTI ONE
              </p>
              <h2 className="v2-h1 mt-3 text-white">
                Bring your business together.
              </h2>
              <p className="v2-body-lg mt-4 max-w-[540px] text-[#E3E3EF]">
                Start with the tools your team needs and discover how connected products can simplify everyday work.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonV2
                  variant="primary"
                  size="lg"
                  withArrow
                  fullWidthMobile
                  onClick={() => openModal("start-free")}
                >
                  Start free
                </ButtonV2>
                <ButtonV2
                  variant="inverse-outline"
                  size="lg"
                  fullWidthMobile
                  onClick={() => openModal("book-demo")}
                >
                  Book a demo
                </ButtonV2>
              </div>
            </div>

            {/* Right Restrained Product Convergence Graphic */}
            <div className="lg:col-span-5">
              <div className="rounded-[18px] border border-white/12 bg-[#1A1A31] p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <HtiOneMarkV2 theme="dark" size={30} />
                    <div>
                      <p className="text-[14px] font-bold text-white">
                        HTI One Suite
                      </p>
                      <p className="text-[11px] text-[#E3E3EF]/80">
                        One login · Shared admin console
                      </p>
                    </div>
                  </div>
                  <span className="rounded-[6px] bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#F9D69B]">
                    5 modules
                  </span>
                </div>

                {/* Converging Connector Accent Bar */}
                <div
                  aria-hidden="true"
                  className="my-4 h-[2px] w-full rounded-full opacity-80"
                  style={{
                    background:
                      "linear-gradient(90deg, #F9D69B, #E51943, #D2D9F9)",
                  }}
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PRODUCTS_V2.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-2.5 rounded-[10px] border border-white/10 bg-white/5 px-3 py-2.5"
                    >
                      <ProductIconV2 productId={p.id} size="sm" />
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-white">
                          {p.name}
                        </p>
                        <p className="truncate text-[11px] text-[#E3E3EF]/75">
                          {p.category}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
