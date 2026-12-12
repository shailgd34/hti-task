"use client";

import React from "react";
import { ContainerV2 } from "../v2/ui/PrimitivesV2";
import { AxReveal } from "./MotionAx";

interface ClientLogo {
  id: string;
  name: string;
  src: string;
}

const HTI_CLIENT_LOGOS: readonly ClientLogo[] = [
  { id: "vectramind", name: "Vectramind", src: "/assets/clients/vectramind.svg" },
  { id: "broadnet", name: "Broad Net", src: "/assets/clients/broadnet.svg" },
  { id: "zen", name: "ZEN Technologies", src: "/assets/clients/zen.svg" },
  { id: "aurigene", name: "Aurigene Oncology", src: "/assets/clients/aurigene.svg" },
  { id: "cell", name: "Cell", src: "/assets/clients/cell.svg" },
  { id: "aadishesh", name: "Addishesh", src: "/assets/clients/aadishesh.png" },
];

export function BrandMarqueeAx() {
  return (
    <section
      aria-label="Organisations placeholder logo showcase"
      className="bg-[#FAFAFA] py-12 md:py-16"
    >
      <ContainerV2>
        <AxReveal direction="up" distance={36}>
          <p className="text-center text-[18px] leading-[26px] font-medium tracking-[-0.02em] text-[#525252] md:text-[20px] md:leading-[28px]">
            Organisations connected with High Tech Infosystems
          </p>

          {/* Horizontal Edge-Faded Client Logo Marquee Strip */}
          <div
            className="group relative mt-8 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="flex w-max items-center gap-6 animate-[axMarquee_28s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[...HTI_CLIENT_LOGOS, ...HTI_CLIENT_LOGOS].map((client, idx) => (
                <div
                  key={`${client.id}-${idx}`}
                  className="flex h-[68px] w-[184px] shrink-0 items-center justify-center rounded-[14px] border border-[#E5E5E5] bg-white px-5 py-3 shadow-[0_1px_4px_rgba(17,17,17,0.03)] transition-all duration-200 hover:border-[#FFD1B3] hover:shadow-[0_6px_20px_rgba(255,107,53,0.09)]"
                >
                  <img
                    src={client.src}
                    alt={client.name}
                    className="max-h-[36px] w-auto max-w-[136px] object-contain opacity-85 transition-opacity duration-200 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] font-medium text-[#737373]">
            Placeholder partner logos pending final customer confirmation
          </p>
        </AxReveal>
      </ContainerV2>

      <style jsx>{`
        @keyframes axMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
