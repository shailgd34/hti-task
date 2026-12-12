"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "@phosphor-icons/react";
import { Container, Section } from "@/components/ui/Container";

const FAQ_ITEMS = [
  {
    question: "What is HTI One?",
    answer:
      "HTI One is a connected platform for hiring, business calling, customer conversations, campaigns and CRM.",
  },
  {
    question: "Can I use just one product?",
    answer:
      "Yes. You can start with an individual product or use several products together.",
  },
  {
    question: "Who is HTI One built for?",
    answer:
      "Staffing agencies, growing HR teams and customer-facing teams in small and mid-sized businesses.",
  },
  {
    question: "How does AI work across the platform?",
    answer:
      "AI helps with repetitive tasks such as resume screening, first-round screening calls and common customer questions. Connected workflows bring these activities together.",
  },
  {
    question: "How can I get started?",
    answer:
      "Start free or book a demo to explore the platform for your business.",
  },
] as const;

/**
 * Compact hairline-divided FAQ accordion.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="faq"
      sectionName="FaqSection"
      surface="white"
      spacing="compact"
      className="py-16 md:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2 text-text-primary">Questions, answered.</h2>
            <p className="type-body mt-3 text-text-secondary">
              Practical details on starting with one module or connecting all five.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border-default border-y border-border-default">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const btnId = `faq-trigger-${idx}`;
                const panelId = `faq-content-${idx}`;

                return (
                  <div key={item.question}>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-forest cursor-pointer"
                    >
                      <span className="font-heading text-[16px] font-semibold text-text-primary md:text-[17px]">
                        {item.question}
                      </span>
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-forest"
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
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
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-[15px] leading-[1.65] text-text-secondary">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
