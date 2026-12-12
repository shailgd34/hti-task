"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

/**
 * Exact cubic-bezier extracted from Axnix WAAPI animations:
 * cubic-bezier(0.12, 0.23, 0.17, 0.99)
 */
export const AX_EASE = [0.12, 0.23, 0.17, 0.99] as const;

export const AX_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 34,
  mass: 1,
};

export const AX_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

/**
 * AxStatusPill
 * Signature Axnix pill badge with continuous radial pulse halo around #FF6B35 indicator.
 */
export function AxStatusPill({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-[14px] leading-[19.6px] font-medium tracking-[-0.02em] text-[#111111] shadow-[0_1px_2px_rgba(17,17,17,0.04)] ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5 items-center justify-center">
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute h-2.5 w-2.5 rounded-full bg-[#FF6B35]"
            animate={{
              scale: [1, 2.3],
              opacity: [0.45, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 0.4,
              ease: "easeOut",
            }}
          />
        )}
        <span className="relative h-2 w-2 rounded-full bg-[#FF6B35]" />
      </span>
      <span>{label}</span>
    </span>
  );
}

/**
 * AxReveal
 * Scroll-triggered entrance matching Axnix's left/right/up motion choreography.
 */
export function AxReveal({
  children,
  direction = "up",
  distance = 44,
  delay = 0,
  duration = 0.85,
  className = "",
}: {
  children: React.ReactNode;
  direction?: "up" | "left" | "right" | "none";
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "left"
      ? { x: -distance, y: 0 }
      : direction === "right"
      ? { x: distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0.001, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={AX_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: AX_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * AxBlurRevealText
 * Matches Axnix's word blur + upward reveal on Hero and Final CTA headlines.
 */
export function AxBlurRevealText({
  lines,
  className = "",
  stagger = 0.065,
  initialDelay = 0,
  duration = 0.72,
  blurPx = 8,
  distanceY = 16,
  triggerOnMount = false,
}: {
  lines: string[];
  className?: string;
  stagger?: number;
  initialDelay?: number;
  duration?: number;
  blurPx?: number;
  distanceY?: number;
  triggerOnMount?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line}
          </span>
        ))}
      </span>
    );
  }

  let wordCursor = 0;

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.trim().split(/\s+/);
        return (
          <span key={lineIdx} className="block">
            {words.map((word, wIdx) => {
              const currentIndex = wordCursor++;
              const motionProps = triggerOnMount
                ? {
                    initial: {
                      opacity: 0.001,
                      y: distanceY,
                      filter: `blur(${blurPx}px)`,
                    },
                    animate: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    },
                  }
                : {
                    initial: {
                      opacity: 0.001,
                      y: distanceY,
                      filter: `blur(${blurPx}px)`,
                    },
                    whileInView: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    },
                    viewport: AX_VIEWPORT,
                  };

              return (
                <React.Fragment key={`${lineIdx}-${wIdx}`}>
                  <motion.span
                    {...motionProps}
                    transition={{
                      duration,
                      delay: initialDelay + currentIndex * stagger,
                      ease: AX_EASE,
                    }}
                    className="inline-block will-change-transform"
                  >
                    {word}
                  </motion.span>
                  {wIdx < words.length - 1 ? " " : ""}
                </React.Fragment>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

/**
 * AxCounter
 * Clean numeric count-up counter using MotionValue + InView (zero cropped stacked digits).
 */
export function AxCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 0.95,
  className = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const count = useMotionValue(prefersReducedMotion ? target : 0);
  const [display, setDisplay] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }
    if (!inView) return;

    const controls = animate(count, target, {
      duration,
      ease: AX_EASE,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [count, duration, inView, prefersReducedMotion, target]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
