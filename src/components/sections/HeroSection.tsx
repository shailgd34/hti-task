"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, CheckCircle, PhoneCall } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { VoiceWaveformLottie } from "@/components/ui/VoiceWaveformLottie";
import { useActionModal } from "./ActionModalProvider";
import { HtiOneLogoMark } from "./SiteHeader";

const SWISS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TARGET_PHRASE = "Better together.";

function WhatsAppDot({ className = "h-3.5 w-3.5" }: { className?: string }) {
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
 * Editorial Framer Motion typing & serif highlight treatment for "Better together."
 */
function EditorialTypedSerif() {
  const prefersReducedMotion = useReducedMotion();
  const [typedCount, setTypedCount] = useState(TARGET_PHRASE.length);
  const [hasTypedOnce, setHasTypedOnce] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let intervalId: number | undefined;
    let current = 0;

    const startDelay = window.setTimeout(() => {
      setTypedCount(0);
      setHasTypedOnce(false);
      intervalId = window.setInterval(() => {
        current += 1;
        setTypedCount(current);
        if (current >= TARGET_PHRASE.length) {
          if (intervalId !== undefined) window.clearInterval(intervalId);
          setHasTypedOnce(true);
        }
      }, 48);
    }, 180);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [prefersReducedMotion]);

  const visibleText = TARGET_PHRASE.slice(0, typedCount);
  const isComplete = typedCount >= TARGET_PHRASE.length;

  if (prefersReducedMotion) {
    return (
      <span className="relative inline-block font-serif italic font-normal tracking-[-0.02em] text-forest">
        {TARGET_PHRASE}
        <svg
          viewBox="0 0 340 16"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[0.06em] left-0 -z-10 h-[0.22em] w-full"
        >
          <path
            d="M 3 12 Q 170 2 337 9.5"
            stroke="#C2E65C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className="relative inline-block font-serif italic font-normal tracking-[-0.02em] text-forest">
      <span className="invisible select-none" aria-hidden="true">
        {TARGET_PHRASE}
      </span>

      <span className="absolute inset-0 inline-flex items-baseline justify-center whitespace-nowrap">
        <span>{visibleText}</span>
        <motion.span
          aria-hidden="true"
          animate={isComplete ? { opacity: [1, 0, 1] } : { opacity: 1 }}
          transition={
            isComplete
              ? { duration: 1.05, repeat: 3, ease: "easeInOut" }
              : undefined
          }
          className={`ml-[3px] inline-block h-[0.76em] w-[2.5px] translate-y-[0.06em] rounded-[1px] ${
            isComplete ? "bg-forest/50" : "bg-forest"
          }`}
        />
      </span>

      {/* Thin, curved editorial lime underline sweep */}
      <svg
        viewBox="0 0 340 16"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.06em] left-0 -z-10 h-[0.22em] w-full"
      >
        <motion.path
          d="M 3 12 Q 170 2 337 9.5"
          stroke="#C2E65C"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            hasTypedOnce
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{ duration: 0.6, ease: SWISS_EASE }}
        />
      </svg>
    </span>
  );
}

/**
 * Centered Attio-inspired Editorial Hero Section.
 * Combines General Sans + Newsreader italic serif typography, tilted herobanner.png
 * dashboard visual, and flanking HTIChat & HTICall contextual product vignettes.
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { openModal } = useActionModal();

  return (
    <Section
      id="hero"
      sectionName="HeroSection"
      surface="main"
      spacing="none"
      className="relative overflow-hidden border-b border-border-default pt-10 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20"
    >
      {/* Subtle Masked Architectural Grid & Soft Radial Depth Behind Hero */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 68% 50% at 50% 42%, rgba(212, 244, 120, 0.16), transparent 72%), linear-gradient(to right, rgba(18, 55, 42, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(18, 55, 42, 0.045) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 44px 44px, 44px 44px",
          maskImage:
            "radial-gradient(ellipse 85% 80% at 50% 45%, #000 35%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 80% at 50% 45%, #000 35%, transparent 95%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Centered Editorial Copy & Conversion Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: SWISS_EASE }}
          className="mx-auto flex max-w-[780px] flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-[8px] border border-border-default bg-bg-white px-3 py-1.5 text-[12px] font-medium text-text-primary shadow-[var(--hti-shadow-xs)]">
            <HtiOneLogoMark className="h-4 w-4" />
            <span>Five products. One intelligent platform.</span>
          </div>

          <h1 className="type-display mt-6 text-text-primary">
            Hire, call and chat.
            <br />
            <EditorialTypedSerif />
          </h1>

          <p className="type-body-lg mt-5 max-w-[560px] text-text-secondary">
            Bring recruitment, business calling and customer conversations together in
            one intelligent platform. Built for growing businesses.
          </p>

          <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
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
              variant="secondary"
              size="lg"
              onClick={() => openModal("book-demo")}
              className="w-full rounded-[8px] sm:w-auto"
            >
              Book a demo
            </Button>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 text-[13px] text-text-secondary">
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lime text-deep-forest">
              <Check size={10} weight="bold" />
            </span>
            <span>Start with one product. Connect more as you grow.</span>
          </div>
        </motion.div>

        {/* Main Product Visual with Subtle Vertical Perspective Tilt & Flanking Chat/Call Assets */}
        <div
          className="relative mx-auto mt-8 w-full max-w-[1240px] md:mt-10"
          style={{ perspective: "1400px" }}
        >
          {/* Left Flanking Vignette: HTIChat WhatsApp Reply */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -14, y: 8 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, y: [0, -4, 0] }
            }
            transition={{
              opacity: { duration: 0.5, delay: 0.25 },
              x: { duration: 0.5, delay: 0.25, ease: SWISS_EASE },
              y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
            }}
            className="absolute bottom-8 left-0 z-20 hidden w-[236px] rounded-[10px] border border-border-default bg-bg-white p-3.5 shadow-[var(--hti-shadow-md)] xl:block"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
                <WhatsAppDot className="h-3.5 w-3.5" />
                <span>HTIChat · WhatsApp</span>
              </span>
              <span className="text-[10px] text-text-secondary">Now</span>
            </div>
            <div className="mt-2.5 flex items-start gap-2.5">
              <img
                src="/assets/images/avatar-tanya.jpg"
                alt="Neha Kapoor"
                className="hti-photo-grade h-7 w-7 shrink-0 rounded-full border border-border-default object-cover"
              />
              <div className="min-w-0">
                <div className="text-[12px] font-medium text-text-primary">
                  Neha Kapoor
                </div>
                <p className="mt-0.5 text-[11px] leading-[1.4] text-text-secondary">
                  Confirmed Thursday 11:00 AM interview slot.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Flanking Vignette: HTICall AI Voice Screening */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 14, y: 8 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, y: [0, 4, 0] }
            }
            transition={{
              opacity: { duration: 0.5, delay: 0.35 },
              x: { duration: 0.5, delay: 0.35, ease: SWISS_EASE },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
            }}
            className="absolute right-0 top-8 z-20 hidden w-[232px] rounded-[10px] border border-forest-border bg-deep-forest p-3.5 text-text-on-forest shadow-[var(--hti-shadow-md)] xl:block"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-medium text-lime">
                <PhoneCall size={13} />
                <span>HTICall · Voice AI</span>
              </span>
              <span className="font-mono text-[10px] text-text-on-forest-muted">
                02:14
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-2.5">
              <img
                src="/assets/images/avatar-rohan.jpg"
                alt="Rohan Sharma"
                className="hti-photo-grade h-7 w-7 shrink-0 rounded-full border border-forest-border object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12px] font-medium text-text-on-forest">
                  Rohan Sharma
                </div>
                <div className="flex items-center gap-1 text-[10px] text-lime">
                  <CheckCircle size={11} weight="fill" />
                  <span>Screening completed</span>
                </div>
              </div>
            </div>
            <div className="mt-2 flex justify-center rounded-[6px] bg-forest/70 py-1">
              <VoiceWaveformLottie className="h-5 w-[96px]" />
            </div>
          </motion.div>

          {/* Tilted Dashboard Mockup */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 24, rotateX: 12 }
            }
            animate={{ opacity: 1, y: 0, rotateX: 7 }}
            transition={{ duration: 0.65, delay: 0.1, ease: SWISS_EASE }}
            style={{ transformOrigin: "center top" }}
          >
            <img
              src="/assets/images/herobanner.png"
              alt="HTI One unified dashboard displaying Overview metrics, HRVeda hiring pipeline, HTICall AI screening call, and HTIChat WhatsApp conversations"
              width={2400}
              height={800}
              className="block h-auto w-full select-none"
            />
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
