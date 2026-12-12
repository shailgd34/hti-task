"use client";

import React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { useActionModal } from "./ActionModalProvider";
import { ConnectedEcosystem } from "./ConnectedEcosystem";

/**
 * Compact 2-Column Dark Forest Final Conversion Section.
 * Left: Editorial CTA copy & buttons. Right: Right-aligned ConnectedEcosystem architecture.
 */
export function ConversionSection() {
  const { openModal } = useActionModal();

  return (
    <Section
      id="conversion"
      sectionName="ConversionSection"
      surface="deep-forest"
      spacing="compact"
      className="border-t border-forest-border py-16 md:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column (5 cols): Editorial Headline, Copy & CTAs */}
          <div className="flex flex-col items-start lg:col-span-5">
            <h2 className="type-h2 text-text-on-forest">
              Your tools should work together. Now they can.
            </h2>

            <p className="type-body-lg mt-4 max-w-[420px] text-text-on-forest-muted">
              Bring hiring, calling and customer conversations into one connected
              platform.
            </p>

            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight size={16} weight="bold" />}
                onClick={() => openModal("start-free")}
                className="w-full rounded-[8px] sm:w-auto"
              >
                Start free
              </Button>
              <Button
                variant="secondary-dark"
                size="lg"
                onClick={() => openModal("book-demo")}
                className="w-full rounded-[8px] sm:w-auto"
              >
                Book a demo
              </Button>
            </div>
          </div>

          {/* Right Column (7 cols, right-aligned): Compact Animated Architecture */}
          <div className="lg:col-span-7 lg:flex lg:justify-end">
            <div className="w-full lg:max-w-[660px]">
              <ConnectedEcosystem />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
