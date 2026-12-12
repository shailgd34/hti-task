"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import {
  ContainerV2,
  SectionHeaderV2,
  ButtonV2,
  ProductIconV2,
} from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";
import type { ProductIdV2 } from "@/lib/tokens-v2";

interface AudienceSolution {
  id: string;
  tag: string;
  title: string;
  bullets: readonly string[];
  products: readonly { id: ProductIdV2; name: string }[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaMode: "start-free" | "book-demo";
  surfaceBg: string;
}

const AUDIENCES: readonly AudienceSolution[] = [
  {
    id: "staffing",
    tag: "STAFFING & RECRUITMENT AGENCIES",
    title: "Manage client requirements, applicants, and screening together.",
    bullets: [
      "Manage multiple hiring requirements",
      "Review candidate applications",
      "Coordinate screening calls",
      "Organise candidate communication",
    ],
    products: [
      { id: "hrveda", name: "HRVeda" },
      { id: "hticall", name: "HTICall" },
      { id: "htichat", name: "HTIChat" },
    ],
    image: "/assets/images/audience-staffing.jpg",
    imageAlt: "Staffing agency leads reviewing client hiring briefs together",
    ctaLabel: "Start free",
    ctaMode: "start-free",
    surfaceBg: "#FAF2F4",
  },
  {
    id: "hr",
    tag: "HR TEAMS IN GROWING BUSINESSES",
    title: "Run structured internal hiring without adding manual spreadsheets.",
    bullets: [
      "Manage internal recruitment",
      "Reduce repetitive screening activities",
      "Coordinate interviews",
      "Keep candidate information organised",
    ],
    products: [
      { id: "hrveda", name: "HRVeda" },
      { id: "hticall", name: "HTICall" },
      { id: "htiomni", name: "HTIOmni" },
    ],
    image: "/assets/images/audience-hr.jpg",
    imageAlt: "HR colleagues collaborating across a laptop in an Indian office",
    ctaLabel: "Start free",
    ctaMode: "start-free",
    surfaceBg: "#F9F9F9",
  },
  {
    id: "customer-sales",
    tag: "CUSTOMER SUPPORT, BPO & SALES TEAMS",
    title: "Keep every call, WhatsApp inquiry, and customer follow-up in sync.",
    bullets: [
      "Manage business calls",
      "Organise customer conversations",
      "Track leads and follow-ups",
      "Keep customer information accessible",
    ],
    products: [
      { id: "hticall", name: "HTICall" },
      { id: "htichat", name: "HTIChat" },
      { id: "hticrm", name: "HTICRM" },
    ],
    image: "/assets/images/audience-support.jpg",
    imageAlt: "Customer support and sales executives managing business calls on headsets",
    ctaLabel: "Book a demo",
    ctaMode: "book-demo",
    surfaceBg: "#F0F8F8",
  },
];

export function BusinessSolutionsSectionV2() {
  const { openModal } = useActionModalV2();

  return (
    <section
      id="solutions"
      className="border-b border-[#E9E9EC] bg-white py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <SectionHeaderV2
          eyebrow="BUILT FOR YOUR TEAM"
          heading="Different teams. One connected way to work."
          description="Whether you manage recruitment, internal hiring or customer conversations, HTI One brings the relevant tools together."
        />

        {/* Three Alternating Photography-Led Editorial Rows */}
        <div className="mt-14 space-y-12 md:space-y-16">
          {AUDIENCES.map((aud, index) => {
            const reverse = index % 2 === 1;
            return (
              <div
                key={aud.id}
                className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[22px] border border-[#E9E9EC] p-5 md:p-8 lg:grid-cols-12 lg:gap-12"
                style={{ backgroundColor: aud.surfaceBg }}
              >
                {/* Authentic Editorial Photograph */}
                <div
                  className={`overflow-hidden rounded-[16px] border border-[#E9E9EC] bg-white lg:col-span-6 ${
                    reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={aud.image}
                      alt={aud.imageAlt}
                      className="hti-photo-grade h-full w-full object-cover object-[center_20%]"
                    />
                  </div>
                </div>

                {/* Audience Benefits, Product Labels & Conversion Action */}
                <div
                  className={`lg:col-span-6 ${
                    reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="v2-eyebrow text-[#C60F35]">{aud.tag}</p>
                  <h3 className="v2-h3 mt-2.5 text-[#1A1A31]">{aud.title}</h3>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {aud.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-[14px] text-[#1A1A31]"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-[#C60F35]"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Relevant Connected Product Labels */}
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="text-[12px] font-semibold text-[#61616D]">
                      Connected modules:
                    </span>
                    {aud.products.map((prod) => (
                      <span
                        key={prod.id}
                        className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#E9E9EC] bg-white px-2.5 py-1 text-[12px] font-semibold text-[#1A1A31]"
                      >
                        <ProductIconV2 productId={prod.id} size="sm" />
                        {prod.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7">
                    <ButtonV2
                      variant={aud.ctaMode === "start-free" ? "primary" : "secondary"}
                      size="md"
                      withArrow
                      onClick={() => openModal(aud.ctaMode, aud.products[0].id)}
                    >
                      {aud.ctaLabel}
                    </ButtonV2>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ContainerV2>
    </section>
  );
}
