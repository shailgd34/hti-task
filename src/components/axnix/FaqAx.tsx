"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { ContainerV2 } from "../v2/ui/PrimitivesV2";
import { AxStatusPill, AxReveal, AX_EASE } from "./MotionAx";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-hti-one",
    question: "What is HTI One?",
    answer:
      "HTI One is an AI-powered business platform that brings recruitment, business calling, customer conversations, campaigns and customer management together.",
  },
  {
    id: "included-products",
    question: "Which products are included in HTI One?",
    answer:
      "HTI One includes five products: HRVeda, HTICall, HTIChat, HTIOmni and HTICRM.",
  },
  {
    id: "individual-products",
    question: "Do I need to use all five products?",
    answer:
      "No. You can choose individual products based on your business needs or explore the complete suite.",
  },
  {
    id: "how-products-connect",
    question: "How do the products work together?",
    answer:
      "The products share one login and admin console. Connected workflows help teams manage activities across different products with less manual work.",
  },
  {
    id: "ai-recruitment",
    question: "How does AI help with recruitment?",
    answer:
      "AI helps with repetitive recruitment tasks such as resume screening and initial candidate screening calls.",
  },
  {
    id: "who-is-it-for",
    question: "Who is HTI One designed for?",
    answer:
      "HTI One is designed for small and growing businesses, recruitment agencies, HR teams, customer support teams and sales teams.",
  },
  {
    id: "start-free",
    question: "Can I get started for free?",
    answer:
      "Yes. HTI One offers a free starting option. You can also explore individual products or the complete suite.",
  },
  {
    id: "book-demo",
    question: "Can I book a demo for my team?",
    answer:
      "Yes. You can book a demo to learn how HTI One can support your team's requirements.",
  },
];

export function FaqAx() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="overflow-x-clip bg-[#FAFAFA] py-16 md:py-24 lg:py-28"
    >
      <ContainerV2>
        {/* 2-Column Left Sticky / Right Sliding Stack matching Axnix FAQ */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <AxReveal direction="left" distance={56} className="lg:sticky lg:top-28">
              <AxStatusPill label="FAQs" />

              <h2 className="mt-5 text-[34px] leading-[1.12] font-medium tracking-[-0.025em] text-[#111111] md:text-[48px] md:leading-[56px]">
                Frequently asked questions.
              </h2>

              <p className="mt-4 max-w-[380px] text-[15px] leading-[23px] text-[#525252]">
                Find answers to common questions about HTI One and its products.
              </p>
            </AxReveal>
          </div>

          <AxReveal direction="right" distance={56} className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-white transition-colors hover:border-[#FFD1B3]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5 cursor-pointer"
                  >
                    <span className="text-[16px] leading-[22px] font-medium tracking-[-0.01em] text-[#111111] md:text-[17px]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={
                        prefersReducedMotion
                          ? { rotate: isOpen ? 45 : 0 }
                          : { rotate: isOpen ? 45 : 0 }
                      }
                      transition={{ duration: 0.22, ease: AX_EASE }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#C2410C]"
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: AX_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-0 md:px-6 md:pb-6">
                          <p className="text-[14px] leading-[22px] text-[#525252]">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </AxReveal>
        </div>
      </ContainerV2>
    </section>
  );
}
