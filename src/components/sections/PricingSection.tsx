"use client";

import React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { useActionModal } from "./ActionModalProvider";

/**
 * Refined, compact pricing-option comparison layout with subtle dividers
 * and a clearly dominant Start free action. Avoids invented pricing or limits.
 */
export function PricingSection() {
  const { openModal } = useActionModal();

  return (
    <Section
      id="pricing"
      sectionName="PricingSection"
      surface="main"
      spacing="compact"
      className="border-b border-border-default py-16 md:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="type-h2 text-text-primary">
              Start with what you need.
              <br />
              <span className="text-text-secondary">Grow when you&apos;re ready.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="type-body text-text-secondary">
              Begin with a single product for your immediate workflow or connect multiple
              HTI One modules under one workspace.
            </p>
          </div>
        </div>

        {/* Clean Hairline-Divided Comparison Table/Grid */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-border-default overflow-hidden rounded-[10px] border border-border-default bg-bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {/* Option 1: Dominant "Free to start" */}
          <div className="flex flex-col justify-between gap-8 bg-forest p-7 text-text-on-forest md:p-8">
            <div>
              <span className="inline-flex w-fit items-center rounded-[6px] border border-lime/35 bg-lime/15 px-2.5 py-1 text-[12px] font-medium text-lime">
                Recommended
              </span>
              <h3 className="mt-3 font-heading text-[24px] font-medium tracking-[-0.02em] text-text-on-forest">
                Free to start
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-text-on-forest-muted">
                Explore HTI One and get started with your team in one shared workspace.
              </p>
            </div>

            <div className="border-t border-forest-border pt-6">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                rightIcon={<ArrowRight size={16} weight="bold" />}
                onClick={() => openModal("start-free")}
                className="rounded-[8px]"
              >
                Start free
              </Button>
            </div>
          </div>

          {/* Option 2: Individual product plans */}
          <div className="flex flex-col justify-between gap-8 p-7 md:p-8">
            <div>
              <span className="inline-flex w-fit items-center rounded-[6px] border border-border-default bg-bg-main px-2.5 py-1 text-[12px] font-medium text-text-secondary">
                Single product
              </span>
              <h3 className="mt-3 font-heading text-[24px] font-medium tracking-[-0.02em] text-text-primary">
                Individual product plans
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-text-secondary">
                Choose the specific HTI One product that fits your team&apos;s immediate
                needs.
              </p>
            </div>

            <div className="border-t border-border-default pt-6">
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                href="#product-suite"
                className="rounded-[8px]"
              >
                Explore products
              </Button>
            </div>
          </div>

          {/* Option 3: Connected suite */}
          <div className="flex flex-col justify-between gap-8 p-7 md:p-8">
            <div>
              <span className="inline-flex w-fit items-center rounded-[6px] border border-border-default bg-bg-main px-2.5 py-1 text-[12px] font-medium text-text-secondary">
                Multi-product
              </span>
              <h3 className="mt-3 font-heading text-[24px] font-medium tracking-[-0.02em] text-text-primary">
                Connected suite
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-text-secondary">
                Bring hiring, calling, chat, journeys, and CRM together as your business
                grows.
              </p>
            </div>

            <div className="border-t border-border-default pt-6">
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={() => openModal("book-demo")}
                className="rounded-[8px]"
              >
                Book a demo
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
