"use client";

import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Play,
  ArrowCounterClockwise,
  FileText,
  Check,
  CheckCircle,
  Checks,
  PhoneCall,
} from "@phosphor-icons/react";
import { Container, Section } from "@/components/ui/Container";
import { ProductIcon } from "@/components/ui/ProductIcon";

const WAVEFORM_BARS = [10, 18, 26, 14, 28, 20, 12, 24, 28, 16, 22, 14, 18, 10];

function WhatsAppMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#247A4D" />
      <path
        d="M16.2 14.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1-.1.2-.6.7-.7.8-.1.1-.3.2-.5.1-.2-.1-1-.4-1.8-1.1-.7-.6-1.1-1.4-1.3-1.6-.1-.2 0-.3.1-.4.1-.1.2-.2.3-.4.1-.1.1-.2.2-.3.1-.1 0-.3 0-.4-.1-.1-.5-1.2-.7-1.6-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.1.8 2.2.9 2.3.1.2 1.6 2.5 3.9 3.4.5.2 1 .4 1.3.5.5.2 1 .1 1.4.1.4-.1 1.3-.5 1.5-1 .2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Section 3: Signature Dark Forest AI Workflow Section.
 * Asymmetric 2-column layout (Left editorial copy + Replay control, Right 2x2 human-centered workflow cards).
 */
export function WorkflowAutomationSection() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev === null) return 0;
        if (prev >= 3) {
          setIsPlaying(false);
          setHasPlayed(true);
          return 3;
        }
        return prev + 1;
      });
    }, 1700);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const startPlayback = () => {
    setActiveStep(0);
    setIsPlaying(true);
  };

  const resetPlayback = () => {
    setIsPlaying(false);
    setActiveStep(null);
  };

  const getCardRing = (idx: number) => {
    if (activeStep === idx) {
      return "ring-2 ring-lime shadow-[0_14px_34px_rgba(11,36,27,0.38)]";
    }
    if (activeStep !== null && activeStep > idx) {
      return "ring-1 ring-lime/55";
    }
    return "ring-1 ring-white/10";
  };

  return (
    <Section
      id="workflow-automation"
      sectionName="WorkflowAutomationSection"
      surface="deep-forest"
      spacing="default"
      className="border-b border-forest-border"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols): Editorial Storytelling & Replay Control */}
          <div className="flex flex-col items-start lg:col-span-5">
            <span className="text-[12px] font-medium text-lime">
              Illustrative recruitment workflow
            </span>

            <h2 className="type-h2 mt-3 text-text-on-forest">
              From application to interview.{" "}
              <span className="text-lime">Without the busywork.</span>
            </h2>

            <p className="type-body-lg mt-4 max-w-[420px] text-text-on-forest-muted">
              Let connected AI agents handle repetitive tasks while your team focuses on
              the decisions that matter.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={startPlayback}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-forest-border bg-forest px-4 py-2 text-[13px] font-medium text-text-on-forest transition-colors hover:border-lime hover:text-lime cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Play size={14} weight="fill" className="text-lime" />
                    <span>Playing step {(activeStep ?? 0) + 1} of 4</span>
                  </>
                ) : hasPlayed ? (
                  <>
                    <ArrowCounterClockwise size={14} weight="bold" className="text-lime" />
                    <span>Replay workflow</span>
                  </>
                ) : (
                  <>
                    <Play size={14} weight="fill" className="text-lime" />
                    <span>Play workflow</span>
                  </>
                )}
              </button>

              {activeStep !== null && (
                <button
                  type="button"
                  onClick={resetPlayback}
                  className="inline-flex min-h-[44px] items-center px-2.5 text-[13px] text-text-on-forest-muted transition-colors hover:text-text-on-forest cursor-pointer"
                >
                  Show all
                </button>
              )}
            </div>
          </div>

          {/* Right Column (7 cols): 2x2 Tactile Human-Centered Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* CARD 01 — Application received */}
            <motion.article
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: activeStep === 0 ? -3 : 0 }
              }
              transition={{ duration: 0.2 }}
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(0);
              }}
              className={`flex cursor-pointer flex-col justify-between rounded-[12px] bg-bg-white p-5 text-text-primary transition-shadow ${getCardRing(
                0
              )}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-text-secondary">
                    01 · HRVeda
                  </span>
                  <ProductIcon product="hrveda" size="sm" variant="bare" className="h-4 w-4" />
                </div>

                <h3 className="mt-2 font-heading text-[18px] font-medium text-text-primary">
                  Application received
                </h3>
              </div>

              <div className="mt-4 rounded-[8px] border border-border-default bg-bg-main p-3.5">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src="/assets/images/avatar-tanya.jpg"
                      alt="Neha Kapoor candidate portrait"
                      className="hti-photo-grade h-9 w-9 shrink-0 rounded-full border border-border-default object-cover"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-semibold text-text-primary">
                        Neha Kapoor
                      </div>
                      <div className="truncate text-[11px] text-text-secondary">
                        Product Designer · Bengaluru
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px] text-text-secondary">2m ago</span>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-[6px] border border-border-default bg-bg-white px-2.5 py-1.5 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
                    <FileText size={13} className="text-forest" />
                    Neha_Kapoor_Resume.pdf
                  </span>
                  <span className="text-[10px] text-text-secondary">1.4 MB</span>
                </div>
              </div>
            </motion.article>

            {/* CARD 02 — Resume screened */}
            <motion.article
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: activeStep === 1 ? -3 : 0 }
              }
              transition={{ duration: 0.2 }}
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(1);
              }}
              className={`flex cursor-pointer flex-col justify-between rounded-[12px] bg-bg-white p-5 text-text-primary transition-shadow ${getCardRing(
                1
              )}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-text-secondary">
                    02 · HRVeda
                  </span>
                  <ProductIcon product="hrveda" size="sm" variant="bare" className="h-4 w-4" />
                </div>

                <h3 className="mt-2 font-heading text-[18px] font-medium text-text-primary">
                  Resume screened
                </h3>
              </div>

              <div className="mt-4 rounded-[8px] border border-border-default bg-bg-main p-3.5">
                <div className="text-[12px] font-medium text-text-primary">
                  Relevant skills matched
                </div>
                <p className="mt-1 text-[11px] leading-[1.45] text-text-secondary">
                  4+ yrs SaaS product design with strong onboarding & design systems work.
                </p>

                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-medium text-text-secondary">
                  {["Figma", "UX research", "B2B SaaS"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-[4px] border border-border-default bg-bg-white px-2 py-0.5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-border-default pt-2.5">
                  <span className="inline-flex items-center gap-1 rounded-[5px] bg-lime px-2 py-0.5 text-[11px] font-semibold text-deep-forest">
                    <Check size={11} weight="bold" />
                    Shortlisted
                  </span>
                  <span className="text-[10px] text-text-secondary">
                    Queued for call
                  </span>
                </div>
              </div>
            </motion.article>

            {/* CARD 03 — Screening call */}
            <motion.article
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: activeStep === 2 ? -3 : 0 }
              }
              transition={{ duration: 0.2 }}
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(2);
              }}
              className={`flex cursor-pointer flex-col justify-between rounded-[12px] bg-bg-white p-5 text-text-primary transition-shadow ${getCardRing(
                2
              )}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-text-secondary">
                    03 · HTICall
                  </span>
                  <ProductIcon product="hticall" size="sm" variant="bare" className="h-4 w-4" />
                </div>

                <h3 className="mt-2 font-heading text-[18px] font-medium text-text-primary">
                  Screening call
                </h3>
              </div>

              <div className="mt-4 rounded-[8px] border border-border-default bg-bg-main p-3.5">
                <div className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <img
                      src="/assets/images/avatar-tanya.jpg"
                      alt="Neha Kapoor call avatar"
                      className="hti-photo-grade h-6 w-6 rounded-full object-cover"
                    />
                    <span className="font-medium text-text-primary">
                      AI voice agent
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-text-secondary">
                    <PhoneCall size={11} className="text-forest" />
                    03:42
                  </span>
                </div>

                {/* Crisp Forest Acoustic Waveform */}
                <div
                  className="my-3 flex h-7 items-center gap-1 rounded-[6px] border border-border-default bg-bg-white px-2.5"
                  aria-hidden="true"
                >
                  <span className="mr-1.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-forest text-lime">
                    <Play size={8} weight="fill" />
                  </span>
                  <div className="flex flex-1 items-center justify-between gap-0.5">
                    {WAVEFORM_BARS.map((h, i) => (
                      <span
                        key={i}
                        className={`w-1 rounded-[1px] ${
                          i % 3 === 0 ? "bg-forest" : "bg-forest/45"
                        }`}
                        style={{ height: `${Math.round(h * 0.58)}px` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-secondary">15-day notice verified</span>
                  <span className="inline-flex items-center gap-1 font-medium text-success">
                    <CheckCircle size={12} weight="fill" />
                    Completed
                  </span>
                </div>
              </div>
            </motion.article>

            {/* CARD 04 — Interview invitation */}
            <motion.article
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: activeStep === 3 ? -3 : 0 }
              }
              transition={{ duration: 0.2 }}
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(3);
              }}
              className={`flex cursor-pointer flex-col justify-between rounded-[12px] bg-bg-white p-5 text-text-primary transition-shadow ${getCardRing(
                3
              )}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-text-secondary">
                    04 · WhatsApp
                  </span>
                  <WhatsAppMark className="h-4 w-4" />
                </div>

                <h3 className="mt-2 font-heading text-[18px] font-medium text-text-primary">
                  Interview invitation
                </h3>
              </div>

              <div className="mt-4 flex flex-col gap-2 rounded-[8px] border border-border-default bg-bg-main p-3.5 text-[11px]">
                <div className="rounded-[6px] bg-bg-secondary px-2.5 py-2 leading-[1.45] text-text-primary">
                  Hi Neha, we&apos;d like to invite you for the next round. Does Thursday
                  at 11:00 AM work?
                </div>

                <div className="flex items-end justify-end gap-1.5">
                  <div className="rounded-[6px] bg-forest px-2.5 py-1.5 text-text-on-forest">
                    Yes, Thursday 11 AM works well!
                  </div>
                  <img
                    src="/assets/images/avatar-tanya.jpg"
                    alt="Neha Kapoor reply avatar"
                    className="hti-photo-grade h-5 w-5 shrink-0 rounded-full object-cover"
                  />
                </div>

                <div className="flex items-center justify-end gap-1 text-[10px] font-medium text-success">
                  <span>Calendar invite sent</span>
                  <Checks size={12} />
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </Container>
    </Section>
  );
}
