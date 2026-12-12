"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ContainerV2, SectionHeaderV2 } from "./ui/PrimitivesV2";

const FAQ_ITEMS = [
  {
    q: "What is HTI One?",
    a: "HTI One is a unified business platform built by High Tech Infosystems that connects five products—HRVeda, HTICall, HTIChat, HTIOmni, and HTICRM—under one login and shared workspace.",
  },
  {
    q: "Do I need to use all five products?",
    a: "No. Businesses can start with an individual product tailored to their immediate requirement and connect additional modules as operations expand.",
  },
  {
    q: "Which businesses is HTI One designed for?",
    a: "HTI One is designed primarily for Indian small and medium-sized businesses—including staffing and recruitment agencies, growing internal HR teams, customer support desks, BPOs, and sales operations teams.",
  },
  {
    q: "How do the products work together?",
    a: "The five products share one login, unified customer and candidate context, and connected workflows—for example, moving from a resume in HRVeda to an HTICall screening call and a WhatsApp invite through HTIChat.",
  },
  {
    q: "How does AI help with everyday tasks?",
    a: "AI assists teams with repetitive work such as resume screening in HRVeda, first-round candidate screening calls in HTICall, and suggested customer replies inside HTIChat.",
  },
  {
    q: "Can I start with an individual product?",
    a: "Yes. You can begin with any single module such as HRVeda, HTICall, HTIChat, HTIOmni, or HTICRM and add more tools later inside the same workspace.",
  },
  {
    q: "How can I book a product demonstration?",
    a: "Click Book a demo anywhere on this page to select your relevant products and request a guided walkthrough with the High Tech Infosystems product team.",
  },
] as const;

export function FaqSectionV2() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="border-b border-[#E9E9EC] bg-white py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeaderV2
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              heading="Everything you need to know."
              description="Clear answers on how HTI One modules work individually or together as one platform."
            />
          </div>

          <div className="divide-y divide-[#E9E9EC] border-y border-[#E9E9EC] lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <div key={item.q}>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#C60F35] cursor-pointer"
                  >
                    <span className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#1A1A31]">
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border transition-colors ${
                        isOpen
                          ? "border-[#C60F35] bg-[#FFEBEF] text-[#C60F35]"
                          : "border-[#E9E9EC] bg-[#F9F9F9] text-[#515164]"
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-[15px] leading-[24px] text-[#515164]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
