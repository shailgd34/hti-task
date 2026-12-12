"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Search,
  Bell,
  FileText,
  PhoneCall,
  MessageCircle,
  GitBranch,
  CheckCircle2,
  Lock,
  PanelLeft,
  RotateCw,
  Calendar,
  ChevronDown,
  MoreVertical,
  Plus,
  Share,
  Copy,
} from "lucide-react";
import { ContainerV2, ButtonV2, HtiOneMarkV2, ProductIconV2 } from "./ui/PrimitivesV2";
import { AxStatusPill, AxBlurRevealText, AX_EASE } from "../axnix/MotionAx";
import { useActionModalV2 } from "./ActionModalProviderV2";
import { PRODUCTS_V2, type ProductIdV2 } from "@/lib/tokens-v2";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type WorkspaceTab = "overview" | ProductIdV2;

const WORKSPACE_TABS: readonly { id: WorkspaceTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "hrveda", label: "HRVeda" },
  { id: "hticall", label: "HTICall" },
  { id: "htichat", label: "HTIChat" },
  { id: "htiomni", label: "HTIOmni" },
  { id: "hticrm", label: "HTICRM" },
];

const TYPEWRITER_PHRASES = ["Work as one."] as const;

function HeroTypewriter() {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState<number>(TYPEWRITER_PHRASES[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const current = TYPEWRITER_PHRASES[phraseIdx];

    if (!deleting && charCount === current.length) {
      const pause = setTimeout(() => setDeleting(true), 2200);
      return () => clearTimeout(pause);
    }

    if (deleting && charCount === 0) {
      const next = setTimeout(() => {
        setDeleting(false);
        setPhraseIdx((p) => (p + 1) % TYPEWRITER_PHRASES.length);
      }, 240);
      return () => clearTimeout(next);
    }

    const step = setTimeout(
      () => {
        setCharCount((c) => (deleting ? c - 1 : c + 1));
      },
      deleting ? 42 : 76
    );
    return () => clearTimeout(step);
  }, [charCount, deleting, phraseIdx, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <span>Work as one.</span>;
  }

  const visibleText = TYPEWRITER_PHRASES[phraseIdx].slice(0, charCount);

  return (
    <span className="inline-flex min-h-[1.08em] items-center justify-center">
      <span>{visibleText}</span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        className="ml-1 inline-block h-[0.86em] w-[3px] rounded-full bg-[#635BFF]"
      />
    </span>
  );
}

export function HeroV2() {
  const heroRef = useRef<HTMLElement>(null);
  const { openModal } = useActionModalV2();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Subtle scroll-linked upward settle on the nested hero board container
        gsap.fromTo(
          ".ax-hero-scroll-frame",
          { y: 0, scale: 1 },
          {
            y: -16,
            scale: 1.01,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#F8FAFC] pt-[112px] pb-16 md:pt-[134px] md:pb-24 lg:pt-[144px] lg:pb-28"
    >
      {/* Subtle luminous radial Indigo and Lavender ambient lighting (--gradient-hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px]"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 85% 5%, rgba(129, 140, 248, 0.38) 0%, rgba(196, 181, 253, 0.28) 40%, rgba(248, 250, 252, 0) 85%), radial-gradient(ellipse 55% 50% at 15% 15%, rgba(232, 229, 255, 0.55) 0%, rgba(248, 250, 252, 0) 78%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [-16, 16, -16],
                opacity: [0.32, 0.44, 0.32],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full blur-[120px] will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at 65% 25%, #818CF8 0%, #C4B5FD 45%, transparent 80%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F8FAFC] to-transparent"
      />

      <ContainerV2 className="relative z-10">
        {/* Centered Editorial 2-Line Typewriter Headline + Pure Apple Liquid Glass Icon-Only Floating Tiles */}
        <div className="relative mx-auto max-w-[1300px]">
          {/* Left Top: Apple Liquid Glass Chat Icon Only (HTIChat) */}
          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0.001, scale: 0.85, y: 18 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: [0, -8, 0] }
            }
            transition={{
              opacity: { duration: 0.55, delay: 0.25 },
              scale: { duration: 0.55, delay: 0.25, ease: AX_EASE },
              y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute left-4 top-2 hidden select-none xl:flex"
          >
            <div
              className="relative flex h-[74px] w-[74px] -rotate-6 items-center justify-center overflow-hidden rounded-[24px] border border-white/90 bg-white/45 backdrop-blur-2xl"
              style={{
                boxShadow:
                  "0 24px 44px -12px rgba(23,23,23,0.14), inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -1px 2px rgba(255,255,255,0.4)",
              }}
            >
              {!prefersReducedMotion && (
                <motion.span
                  className="pointer-events-none absolute -inset-y-4 -left-1/2 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/65 to-transparent"
                  animate={{ x: ["-60%", "260%"] }}
                  transition={{ duration: 4.2, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
                />
              )}
              <div className="relative flex h-12 w-12 items-center justify-center rounded-[16px] bg-gradient-to-br from-[#A78BFA] via-[#635BFF] to-[#4F46E5] shadow-[inset_0_2px_4px_rgba(255,255,255,0.65),0_8px_16px_-4px_rgba(99,91,255,0.42)]">
                <MessageCircle
                  size={23}
                  className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
                  strokeWidth={2.1}
                />
                {!prefersReducedMotion && (
                  <motion.span
                    className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white shadow-sm"
                    animate={{ scale: [1, 1.28, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#635BFF]" />
                  </motion.span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Left Bottom: Apple Liquid Glass Recruitment Icon Only (HRVeda) */}
          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0.001, scale: 0.85, y: 18 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: [0, 7, 0] }
            }
            transition={{
              opacity: { duration: 0.55, delay: 0.36 },
              scale: { duration: 0.55, delay: 0.36, ease: AX_EASE },
              y: { duration: 5.4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute left-16 bottom-2 hidden select-none xl:flex"
          >
            <div
              className="relative flex h-[64px] w-[64px] rotate-[7deg] items-center justify-center overflow-hidden rounded-[20px] border border-white/90 bg-white/45 backdrop-blur-2xl"
              style={{
                boxShadow:
                  "0 20px 40px -12px rgba(23,23,23,0.12), inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -1px 2px rgba(255,255,255,0.35)",
              }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-gradient-to-br from-[#312E81] to-[#181825] text-[#C4B5FD] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.28),0_6px_14px_rgba(49,46,129,0.28)]">
                <FileText size={19} strokeWidth={2} />
              </div>
            </div>
          </motion.div>

          {/* Right Top: Apple Liquid Glass Voice Call Icon Only (HTICall) */}
          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0.001, scale: 0.85, y: 18 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: [0, -7, 0] }
            }
            transition={{
              opacity: { duration: 0.55, delay: 0.3 },
              scale: { duration: 0.55, delay: 0.3, ease: AX_EASE },
              y: { duration: 5.1, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute right-4 top-0 hidden select-none xl:flex"
          >
            <div
              className="relative flex h-[74px] w-[74px] rotate-[8deg] items-center justify-center overflow-hidden rounded-[24px] border border-white/90 bg-white/40 backdrop-blur-2xl"
              style={{
                boxShadow:
                  "0 24px 44px -12px rgba(23,23,23,0.14), inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -1px 2px rgba(255,255,255,0.4)",
              }}
            >
              {!prefersReducedMotion && (
                <motion.span
                  className="pointer-events-none absolute -inset-y-4 -left-1/2 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/65 to-transparent"
                  animate={{ x: ["-60%", "260%"] }}
                  transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }}
                />
              )}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { rotate: [0, -6, 6, -4, 0] }
                }
                transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.5 }}
                className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-gradient-to-br from-[#312E81] to-[#181825] shadow-[inset_0_1px_2px_rgba(255,255,255,0.28),0_8px_16px_rgba(49,46,129,0.3)]"
              >
                <PhoneCall
                  size={22}
                  className="text-[#C4B5FD]"
                  strokeWidth={2}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Bottom: Apple Liquid Glass Workflow Icon Only (HTIOmni) */}
          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0.001, scale: 0.85, y: 18 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: [0, 8, 0] }
            }
            transition={{
              opacity: { duration: 0.55, delay: 0.42 },
              scale: { duration: 0.55, delay: 0.42, ease: AX_EASE },
              y: { duration: 5.6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute right-16 bottom-2 hidden select-none xl:flex"
          >
            <div
              className="relative flex h-[64px] w-[64px] -rotate-6 items-center justify-center overflow-hidden rounded-[20px] border border-white/90 bg-white/40 backdrop-blur-2xl"
              style={{
                boxShadow:
                  "0 20px 40px -12px rgba(23,23,23,0.12), inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -1px 2px rgba(255,255,255,0.35)",
              }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-gradient-to-br from-[#A78BFA] to-[#635BFF] text-white shadow-[inset_0_1.5px_3px_rgba(255,255,255,0.6),0_6px_14px_-4px_rgba(99,91,255,0.42)]">
                <GitBranch size={19} strokeWidth={2.1} />
              </div>
            </div>
          </motion.div>

          <div className="relative z-10 mx-auto max-w-[840px] text-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: AX_EASE }}
              className="mb-5 flex justify-center"
            >
              <AxStatusPill label="Unified Business Platform" />
            </motion.div>

            <h1
              id="hero-heading"
              className="text-[32px] leading-[1.1] font-medium tracking-[-0.03em] text-[#131225] sm:text-[42px] lg:text-[48px] xl:text-[54px] lg:leading-[1.08]"
              style={{ fontFamily: "var(--font-inter-display), var(--font-inter), ui-sans-serif, system-ui, sans-serif" }}
            >
              <AxBlurRevealText
                lines={["Hire smarter. Communicate better."]}
                triggerOnMount
                initialDelay={0.04}
                stagger={0.055}
                duration={0.55}
                blurPx={4}
                distanceY={14}
                className="block lg:whitespace-nowrap"
              />
              <span className="mt-1 block text-[#131225]">
                <HeroTypewriter />
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-[580px] text-[16px] leading-[24px] text-[#52525B] md:text-[17px] md:leading-[26px]">
              <AxBlurRevealText
                lines={[
                  "Manage hiring, business calls, customer conversations, campaigns and customer relationships from one connected platform.",
                ]}
                triggerOnMount
                initialDelay={0.14}
                stagger={0.016}
                duration={0.42}
                blurPx={4}
                distanceY={8}
              />
            </p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.24,
                ease: AX_EASE,
              }}
              className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <ButtonV2
                variant="primary"
                size="lg"
                fullWidthMobile
                onClick={() => openModal("start-free")}
              >
                Start free
              </ButtonV2>
              <ButtonV2
                variant="outline"
                size="lg"
                fullWidthMobile
                className="border-[#E4E4E7] bg-white/90 backdrop-blur-sm hover:border-[#C4B5FD] hover:bg-white"
                onClick={() => openModal("book-demo")}
              >
                Book a demo
              </ButtonV2>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.34,
                ease: AX_EASE,
              }}
              className="mt-4 text-[13px] font-medium tracking-[-0.01em] text-[#52525B]"
            >
              Five connected products. One login.
            </motion.p>
          </div>
        </div>

        {/* Straight-On Wide Translucent Browser Frame matching Axnix Reference Overview */}
        <div className="mx-auto mt-10 max-w-[1160px] md:mt-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 260,
                    damping: 36,
                    mass: 1,
                    delay: 0.34,
                  }
            }
            className="ax-hero-scroll-frame will-change-transform"
          >
            {/* Outer frosted browser shell letting the Hero Indigo glow shine softly through */}
            <div className="overflow-hidden rounded-[26px] border border-white/75 bg-white/35 backdrop-blur-xl shadow-[0_28px_70px_-14px_rgba(19,18,37,0.14)]">
              {/* Frosted Transparent Browser Top Bar matching Axnix */}
              <div className="flex items-center justify-between gap-3 border-b border-white/40 bg-white/35 px-4 py-2.5 sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#131225]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D8]" />
                  </div>
                  <PanelLeft size={14} className="hidden text-[#52525B] sm:block" />
                </div>

                <div className="flex max-w-[340px] flex-1 items-center justify-between gap-2 rounded-[10px] border border-white/60 bg-white/55 px-3 py-1 text-[12px] text-[#52525B]">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Lock size={11} className="shrink-0" />
                    <span className="truncate">app.htione.in</span>
                  </span>
                  <RotateCw size={12} className="shrink-0 text-[#52525B]" />
                </div>

                <div className="hidden items-center gap-2.5 text-[#52525B] sm:flex">
                  <Share size={13} />
                  <Plus size={14} />
                  <Copy size={13} />
                </div>
              </div>

              {/* Inner Crisp App Canvas */}
              <div className="m-2 overflow-hidden rounded-[18px] border border-[#E4E4E7] bg-white sm:m-2.5">
                {/* HTI One App Navigation Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] px-4 py-3 sm:px-6">
                  <div className="flex items-center gap-2.5">
                    <HtiOneMarkV2 theme="light" size={28} />
                    <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#131225]">
                      HTI One
                    </span>
                  </div>

                  {/* Clickable Pill Switcher */}
                  <div
                    role="tablist"
                    aria-label="HTI One workspace modules"
                    className="flex items-center gap-1 overflow-x-auto rounded-full border border-[#E4E4E7] bg-[#F5F5F7] p-1 max-w-full"
                  >
                    {WORKSPACE_TABS.map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "text-[#4F46E5]"
                              : "text-[#52525B] hover:text-[#131225]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="ax-hero-workspace-pill"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#E8E5FF]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* User Profile Bar matching Axnix Reference */}
                  <div className="hidden items-center gap-2 sm:flex">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#F8FAFC] text-[#52525B]">
                      <Search size={14} />
                    </span>
                    <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#F8FAFC] text-[#52525B]">
                      <Bell size={14} />
                      <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
                    </span>
                    <div className="flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8FAFC] py-1 pl-1 pr-2.5">
                      <div className="relative h-6 w-6 overflow-hidden rounded-full bg-[#E4E4E7]">
                        <Image
                          src="/assets/images/avatar-neha.jpg"
                          alt="Workspace Admin profile"
                          fill
                          sizes="24px"
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left leading-tight">
                        <span className="block text-[11px] font-semibold text-[#131225]">
                          Workspace Admin
                        </span>
                        <span className="block text-[10px] text-[#52525B]">
                          Shared workspace
                        </span>
                      </div>
                      <ChevronDown size={12} className="text-[#52525B]" />
                    </div>
                  </div>
                </div>

                {/* Workspace Body Area */}
                <div className="p-4 sm:p-6">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeTab}
                      initial={prefersReducedMotion ? false : { opacity: 0.001, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0.001, y: -4 }}
                      transition={{ duration: 0.2, ease: AX_EASE }}
                    >
                  {activeTab === "overview" ? (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#131225] sm:text-[24px]">
                            Workspace Overview
                          </h2>
                          <p className="mt-0.5 text-[13px] text-[#52525B]">
                            Illustrative view of your connected HTI One workspace.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => openModal("start-free")}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#111111] px-4 text-[12px] font-medium text-white transition-colors hover:bg-[#27272A] cursor-pointer"
                        >
                          <Plus size={13} />
                          <span>Create Workflow</span>
                        </button>
                      </div>

                      {/* Two Balanced Dashboard Cards matching media_1797101264579_8ac58b88.jpg */}
                      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
                        {/* Left Card: Workspace Activity Overview + Indigo Area Curve + Floating Callout */}
                        <div className="rounded-[16px] border border-[#E4E4E7] bg-[#F8FAFC] p-4 sm:p-5 lg:col-span-7">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[14px] font-semibold text-[#131225]">
                              Your daily workflow
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-[8px] border border-[#E4E4E7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#52525B]">
                              Illustrative view <ChevronDown size={11} />
                            </span>
                          </div>

                          <div className="relative mt-4 h-[175px] w-full rounded-[12px] border border-[#E4E4E7] bg-white p-3">
                            {/* Floating Stage Tooltip Box matching Axnix card callout */}
                            <div className="absolute left-6 top-3 z-10 rounded-[10px] border border-[#E4E4E7] bg-white px-3 py-1.5 shadow-[0_6px_18px_rgba(19,18,37,0.06)]">
                              <div className="text-[10px] text-[#52525B]">
                                Connected workflow · HRVeda → HTICall
                              </div>
                              <div className="mt-0.5 flex items-center gap-1.5 text-[12px] font-semibold text-[#131225]">
                                <span>Screening completed</span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8E5FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#4F46E5]">
                                  ● Less manual work
                                </span>
                              </div>
                            </div>

                            <svg
                              viewBox="0 0 520 140"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-full w-full"
                              aria-hidden="true"
                            >
                              <defs>
                                <linearGradient id="axHeroArea" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#818CF8" stopOpacity="0.38" />
                                  <stop offset="100%" stopColor="#818CF8" stopOpacity="0.02" />
                                </linearGradient>
                              </defs>
                              <path
                                d="M10 120 L 55 112 L 95 118 L 135 92 L 175 104 L 220 74 L 265 96 L 315 80 L 365 90 L 420 58 L 465 48 L 510 30 L 510 135 L 10 135 Z"
                                fill="url(#axHeroArea)"
                              />
                              <path
                                d="M10 120 L 55 112 L 95 118 L 135 92 L 175 104 L 220 74 L 265 96 L 315 80 L 365 90 L 420 58 L 465 48 L 510 30"
                                stroke="#635BFF"
                                strokeWidth="2.2"
                                strokeLinejoin="round"
                              />
                              <line x1="220" y1="74" x2="220" y2="135" stroke="#818CF8" strokeWidth="1" strokeDasharray="3 3" />
                              <circle cx="220" cy="74" r="5" fill="#635BFF" stroke="#FFFFFF" strokeWidth="2" />
                            </svg>
                          </div>

                          {/* Compact Connected Daily Log Strip */}
                          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <div className="flex items-center justify-between rounded-[10px] border border-[#E4E4E7] bg-white px-3 py-2 text-[12px]">
                              <span className="truncate font-medium text-[#131225]">
                                Applications received · HRVeda
                              </span>
                              <span className="shrink-0 rounded-full bg-[#E8E5FF] px-2 py-0.5 text-[10px] font-semibold text-[#4F46E5]">
                                Resume screening
                              </span>
                            </div>
                            <div className="flex items-center justify-between rounded-[10px] border border-[#E4E4E7] bg-white px-3 py-2 text-[12px]">
                              <span className="truncate font-medium text-[#131225]">
                                Incoming call · HTICall
                              </span>
                              <span className="shrink-0 rounded-full bg-[#E8E5FF] px-2 py-0.5 text-[10px] font-semibold text-[#4F46E5]">
                                Call completed
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right Card: Connected Platform Overview Gauge */}
                        <div className="flex flex-col justify-between rounded-[16px] border border-[#E4E4E7] bg-[#F8FAFC] p-4 sm:p-5 lg:col-span-5">
                          <div className="flex items-center justify-between">
                            <span className="text-[14px] font-semibold text-[#131225]">
                              Connected Platform
                            </span>
                            <MoreVertical size={14} className="text-[#52525B]" />
                          </div>

                          {/* Semicircle Gauge with Electric Indigo Gradient + Hatched Tail */}
                          <div className="relative mx-auto mt-3 flex w-full max-w-[270px] flex-col items-center justify-center rounded-[12px] border border-[#E4E4E7] bg-white px-4 pt-5 pb-4">
                            <svg
                              viewBox="0 0 220 120"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-[210px] overflow-visible"
                              aria-hidden="true"
                            >
                              <defs>
                                <pattern
                                  id="axHatchedArc"
                                  width="5"
                                  height="5"
                                  patternTransform="rotate(45 0 0)"
                                  patternUnits="userSpaceOnUse"
                                >
                                  <line x1="0" y1="0" x2="0" y2="5" stroke="#B5B5B5" strokeWidth="1.5" />
                                </pattern>
                              </defs>
                              {/* Background hatched semi-arc */}
                              <path
                                d="M 24 108 A 86 86 0 0 1 196 108"
                                stroke="url(#axHatchedArc)"
                                strokeWidth="22"
                                strokeLinecap="round"
                              />
                              {/* Bright green primary segment */}
                              <path
                                d="M 24 108 A 86 86 0 0 1 116 22"
                                stroke="#635BFF"
                                strokeWidth="22"
                                strokeLinecap="round"
                              />
                              {/* Deep sage secondary segment */}
                              <path
                                d="M 118 22 A 86 86 0 0 1 162 42"
                                stroke="#A78BFA"
                                strokeWidth="22"
                                strokeLinecap="round"
                              />
                            </svg>
                            <div className="-mt-11 text-center">
                              <span className="block text-[34px] leading-none font-semibold tracking-[-0.03em] text-[#131225]">
                                5
                              </span>
                              <span className="mt-1 block text-[11px] font-medium text-[#52525B]">
                                Connected products · Illustrative
                              </span>
                            </div>
                          </div>

                          <div className="mt-3 space-y-1.5">
                            {[
                              { name: "HRVeda + HTICall", status: "Screening completed" },
                              { name: "HTIChat + HTICRM", status: "Follow-up required" },
                            ].map((row) => (
                              <div
                                key={row.name}
                                className="flex items-center justify-between rounded-[10px] border border-[#E4E4E7] bg-white px-3 py-2 text-[12px]"
                              >
                                <span className="font-medium text-[#131225]">
                                  {row.name}
                                </span>
                                <span className="text-[11px] font-medium text-[#4F46E5]">
                                  {row.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                  /* Focused Module View when user clicks any of the 5 product pills */
                  (() => {
                    const mod =
                      PRODUCTS_V2.find((p) => p.id === activeTab) ??
                      PRODUCTS_V2[0];
                    return (
                      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                        <div className="md:col-span-5">
                          <div className="flex items-center gap-2.5">
                            <ProductIconV2 productId={mod.id} size="md" />
                            <div>
                              <h2 className="text-[20px] font-semibold text-[#131225]">
                                {mod.name}
                              </h2>
                              <p className="text-[12px] text-[#52525B]">
                                {mod.category}
                              </p>
                            </div>
                          </div>
                          <p className="mt-3 text-[14px] leading-[21px] text-[#52525B]">
                            {mod.summary}
                          </p>
                          <ul className="mt-4 space-y-2">
                            {mod.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex items-center gap-2 text-[13px] font-medium text-[#131225]"
                              >
                                <CheckCircle2
                                  size={14}
                                  className="shrink-0 text-[#4F46E5]"
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-[14px] border border-[#E4E4E7] bg-[#F8FAFC] p-4 md:col-span-7">
                          <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                            <span className="text-[13px] font-semibold text-[#131225]">
                              {mod.name} Workspace Capabilities
                            </span>
                            <span className="rounded-full bg-[#E8E5FF] px-2.5 py-0.5 text-[11px] font-medium text-[#4F46E5] border border-[#DDD6FE]">
                              Connected to HTI One
                            </span>
                          </div>
                          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {mod.megaLinks.map((cap, idx) => (
                              <div
                                key={cap}
                                className="rounded-[10px] border border-[#E4E4E7] bg-white p-3"
                              >
                                <p className="text-[12px] font-semibold text-[#131225]">
                                  {cap}
                                </p>
                                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#52525B]">
                                  {idx === 0 ? (
                                    <FileText size={12} className="text-[#635BFF]" />
                                  ) : (
                                    <Calendar size={12} className="text-[#635BFF]" />
                                  )}
                                  Shared workspace module
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()
                )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
          </motion.div>

          <p className="mt-3 text-center text-[12px] text-[#71717A]">
            Illustrative HTI One workspace preview · Interface built with React components
          </p>
        </div>
      </ContainerV2>
    </section>
  );
}
