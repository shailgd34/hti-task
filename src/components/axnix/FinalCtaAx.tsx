"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { CheckCircle2, PhoneCall, Sparkles } from "lucide-react";
import { ContainerV2, ButtonV2 } from "../v2/ui/PrimitivesV2";
import { useActionModalV2 } from "../v2/ActionModalProviderV2";
import { AxBlurRevealText, AxReveal } from "./MotionAx";

export function FinalCtaAx() {
  const { openModal } = useActionModalV2();
  const bannerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const leftCardRotate = useTransform(scrollYProgress, [0, 1], [-15, -7]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [-16, 18]);
  const rightCardRotate = useTransform(scrollYProgress, [0, 1], [15, 7]);

  return (
    <section className="overflow-x-clip bg-[#FAFAFA] py-10 md:py-16">
      <ContainerV2>
        {/* Full-Width Rounded-[24px] Banner with Axnix Parallax Tilted Cards + Blur Typography Reveal */}
        <div
          ref={bannerRef}
          className="relative overflow-hidden rounded-[24px] border border-[#E5E5E5] bg-white px-6 py-16 text-center md:px-14 md:py-24"
          style={{
            background:
              "linear-gradient(115deg, #FFFFFF 0%, #FFF5ED 35%, #FFD1B3 65%, #FF9F68 100%)",
          }}
        >
          {/* Ambient breathing lime highlight matching Axnix rotated gradient Shape */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -right-12 -bottom-16 h-[320px] w-[360px] rounded-full blur-[80px]"
              style={{
                background: "linear-gradient(270deg, #FF6B35 20%, #FFD1B3 98%)",
              }}
            />
          )}

          {/* Left Edge-Cropped Floating Card with Scroll Parallax (Desktop) */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : { y: leftCardY, rotate: leftCardRotate }
            }
            className="pointer-events-none absolute -left-8 top-12 hidden w-[210px] rounded-[20px] border border-white/80 bg-white/95 p-4 text-left shadow-[0_20px_40px_-20px_rgba(23,23,23,0.18)] will-change-transform lg:block"
          >
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#C2410C]">
              <Sparkles size={13} />
              HRVeda · Screening
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-[#FF6B35] bg-[#FFF5ED] text-[12px] font-semibold text-[#111111]">
                AI
              </div>
              <div>
                <div className="text-[12px] font-medium text-[#111111]">
                  Resume screening
                </div>
                <div className="text-[11px] text-[#525252]">
                  Applications received
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Edge-Cropped Floating Card with Scroll Parallax (Desktop) */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : { y: rightCardY, rotate: rightCardRotate }
            }
            className="pointer-events-none absolute -right-8 bottom-8 hidden w-[225px] rounded-[20px] border border-white/60 bg-white/95 p-4 text-left shadow-[0_20px_40px_-20px_rgba(23,23,23,0.22)] will-change-transform lg:block"
          >
            <div className="flex items-center justify-between text-[11px] font-medium text-[#525252]">
              <span>HTICall · HTIChat</span>
              <PhoneCall size={12} className="text-[#C2410C]" />
            </div>
            <div className="mt-2 text-[15px] font-medium tracking-[-0.02em] text-[#111111]">
              Interview scheduled
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#C2410C]">
              <CheckCircle2 size={13} className="text-[#FF6B35]" />
              Call completed
            </div>
          </motion.div>

          {/* Centered Conversion Copy & CTAs with Blur Word Reveal */}
          <div className="relative z-10 mx-auto max-w-[600px]">
            <h2 className="text-[34px] leading-[1.12] font-medium tracking-[-0.025em] text-[#111111] md:text-[48px] md:leading-[56px]">
              <AxBlurRevealText
                lines={["Bring your team and", "tools together."]}
                stagger={0.07}
                blurPx={12}
                distanceY={14}
              />
            </h2>

            <AxReveal direction="up" distance={20} delay={0.18}>
              <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[23px] text-[#525252]">
                Start with the products your business needs and manage them from one connected platform.
              </p>
            </AxReveal>

            <AxReveal direction="up" distance={24} delay={0.26}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <ButtonV2
                  variant="primary"
                  size="lg"
                  withArrow
                  onClick={() => openModal("start-free")}
                >
                  Start free
                </ButtonV2>

                <ButtonV2
                  variant="outline"
                  size="lg"
                  onClick={() => openModal("book-demo")}
                  className="bg-white/90 hover:bg-white"
                >
                  Book a demo
                </ButtonV2>
              </div>
            </AxReveal>
          </div>
        </div>
      </ContainerV2>
    </section>
  );
}
