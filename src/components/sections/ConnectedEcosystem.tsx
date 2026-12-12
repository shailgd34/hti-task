"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  UsersThree,
  PhoneCall,
  ChatCircleText,
  GitBranch,
  Kanban,
} from "@phosphor-icons/react";
import type { ProductKey } from "@/lib/tokens";
import { HtiOneLogoMark } from "./SiteHeader";

interface EcosystemModule {
  id: ProductKey;
  name: string;
  duration: number;
  delay: number;
  bidirectional?: boolean;
  icon: React.ComponentType<{
    size?: number;
    weight?: "regular" | "duotone" | "bold";
    className?: string;
  }>;
}

const MODULES: EcosystemModule[] = [
  { id: "hrveda", name: "HRVeda", duration: 2.9, delay: 0.2, icon: UsersThree },
  { id: "hticall", name: "HTICall", duration: 2.6, delay: 0.85, icon: PhoneCall },
  { id: "htichat", name: "HTIChat", duration: 3.3, delay: 0.45, icon: ChatCircleText },
  { id: "htiomni", name: "HTIOmni", duration: 3.6, delay: 1.2, bidirectional: true, icon: GitBranch },
  { id: "hticrm", name: "HTICRM", duration: 3.1, delay: 1.6, bidirectional: true, icon: Kanban },
];

interface Point {
  x: number;
  y: number;
}

interface ComputedRoute {
  id: ProductKey;
  d: string;
  start: Point;
  end: Point;
}

function buildVerticalOrthogonalPath(
  start: Point,
  end: Point,
  midY: number,
  radius = 12
): string {
  const dx = end.x - start.x;
  const dirY1 = midY >= start.y ? 1 : -1;
  const dirY2 = end.y >= midY ? 1 : -1;

  if (Math.abs(dx) < 3) {
    return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  }

  const dirX = dx > 0 ? 1 : -1;
  const r = Math.min(
    radius,
    Math.abs(dx) / 2,
    Math.abs(midY - start.y) / 2,
    Math.abs(end.y - midY) / 2
  );

  if (r < 2) {
    return `M ${start.x} ${start.y} L ${start.x} ${midY} L ${end.x} ${midY} L ${end.x} ${end.y}`;
  }

  return [
    `M ${start.x} ${start.y}`,
    `L ${start.x} ${midY - dirY1 * r}`,
    `Q ${start.x} ${midY} ${start.x + dirX * r} ${midY}`,
    `L ${end.x - dirX * r} ${midY}`,
    `Q ${end.x} ${midY} ${end.x} ${midY + dirY2 * r}`,
    `L ${end.x} ${end.y}`,
  ].join(" ");
}

function buildMobileBusPath(start: Point, end: Point, busX: number, radius = 10): string {
  const dy = end.y - start.y;
  if (Math.abs(dy) < 3) {
    return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  }
  const r = Math.min(radius, Math.abs(dy) / 2, Math.abs(end.x - busX) / 2);
  return [
    `M ${start.x} ${start.y}`,
    `L ${busX} ${end.y - r}`,
    `Q ${busX} ${end.y} ${busX + r} ${end.y}`,
    `L ${end.x} ${end.y}`,
  ].join(" ");
}

/**
 * Compact Right-Aligned Software Integration Architecture.
 * Uses frosted glass square icon tiles with clean text below (no outer box)
 * connected to the central HTI One engine via orthogonal rounded-90° SVG paths.
 */
export function ConnectedEcosystem() {
  const rootRef = useRef<HTMLDivElement>(null);
  const desktopCanvasRef = useRef<HTMLDivElement>(null);
  const mobileCanvasRef = useRef<HTMLDivElement>(null);

  const centralDesktopRef = useRef<HTMLDivElement>(null);
  const centralDesktopIconRef = useRef<HTMLSpanElement>(null);
  const centralMobileRef = useRef<HTMLDivElement>(null);

  const desktopCardRefs = useRef<Partial<Record<ProductKey, HTMLDivElement | null>>>({});
  const mobileCardRefs = useRef<Partial<Record<ProductKey, HTMLDivElement | null>>>({});

  const [hoveredId, setHoveredId] = useState<ProductKey | null>(null);
  const [desktopSize, setDesktopSize] = useState({ w: 660, h: 360 });
  const [desktopRoutes, setDesktopRoutes] = useState<ComputedRoute[]>([]);
  const [mobileSize, setMobileSize] = useState({ w: 350, h: 390 });
  const [mobileRoutes, setMobileRoutes] = useState<ComputedRoute[]>([]);

  const prefersReducedMotion = useReducedMotion();
  const hasEntered = useInView(rootRef, { once: true, amount: 0.2 });
  const isInViewport = useInView(rootRef, { once: false, amount: 0.08 });

  const recalculatePaths = useCallback(() => {
    const dContainer = desktopCanvasRef.current;
    const dCentral = centralDesktopRef.current;
    const dCentralIcon = centralDesktopIconRef.current;
    if (dContainer && dCentral && dCentralIcon && dContainer.offsetWidth > 0) {
      const cRect = dContainer.getBoundingClientRect();
      const hubRect = dCentral.getBoundingClientRect();
      const iconRect = dCentralIcon.getBoundingClientRect();
      setDesktopSize({ w: cRect.width, h: cRect.height });

      const hubPorts: Record<ProductKey, Point> = {
        hrveda: {
          x: iconRect.left - cRect.left + iconRect.width * 0.22,
          y: iconRect.top - cRect.top - 4,
        },
        hticall: {
          x: iconRect.left - cRect.left + iconRect.width * 0.5,
          y: iconRect.top - cRect.top - 4,
        },
        htichat: {
          x: iconRect.left - cRect.left + iconRect.width * 0.78,
          y: iconRect.top - cRect.top - 4,
        },
        htiomni: {
          x: iconRect.left - cRect.left + iconRect.width * 0.3,
          y: hubRect.bottom - cRect.top + 6,
        },
        hticrm: {
          x: iconRect.left - cRect.left + iconRect.width * 0.7,
          y: hubRect.bottom - cRect.top + 6,
        },
      };

      const nextDesktopRoutes: ComputedRoute[] = [];
      MODULES.forEach((mod) => {
        const cardEl = desktopCardRefs.current[mod.id];
        if (!cardEl) return;
        const r = cardEl.getBoundingClientRect();
        const isTopRow = mod.id === "hrveda" || mod.id === "hticall" || mod.id === "htichat";
        const start: Point = isTopRow
          ? { x: r.left - cRect.left + r.width / 2, y: r.bottom - cRect.top + 6 }
          : { x: r.left - cRect.left + r.width / 2, y: r.top - cRect.top - 4 };
        const end = hubPorts[mod.id];
        const midY = start.y + (end.y - start.y) * 0.5;

        nextDesktopRoutes.push({
          id: mod.id,
          start,
          end,
          d: buildVerticalOrthogonalPath(start, end, midY, 12),
        });
      });
      setDesktopRoutes(nextDesktopRoutes);
    }

    const mContainer = mobileCanvasRef.current;
    const mCentral = centralMobileRef.current;
    if (mContainer && mCentral && mContainer.offsetWidth > 0) {
      const cRect = mContainer.getBoundingClientRect();
      const hubRect = mCentral.getBoundingClientRect();
      setMobileSize({ w: cRect.width, h: cRect.height });

      const busX = 14;
      const hubPort: Point = { x: busX, y: hubRect.bottom - cRect.top };
      const nextMobileRoutes: ComputedRoute[] = [];
      MODULES.forEach((mod) => {
        const cardEl = mobileCardRefs.current[mod.id];
        if (!cardEl) return;
        const r = cardEl.getBoundingClientRect();
        const end: Point = {
          x: r.left - cRect.left - 4,
          y: r.top - cRect.top + r.height / 2,
        };
        nextMobileRoutes.push({
          id: mod.id,
          start: hubPort,
          end,
          d: buildMobileBusPath(hubPort, end, busX, 8),
        });
      });
      setMobileRoutes(nextMobileRoutes);
    }
  }, []);

  useEffect(() => {
    recalculatePaths();
    const observer = new ResizeObserver(() => recalculatePaths());
    if (desktopCanvasRef.current) observer.observe(desktopCanvasRef.current);
    if (mobileCanvasRef.current) observer.observe(mobileCanvasRef.current);
    window.addEventListener("resize", recalculatePaths);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", recalculatePaths);
    };
  }, [recalculatePaths]);

  const setDesktopCardRef = (id: ProductKey) => (el: HTMLDivElement | null) => {
    desktopCardRefs.current[id] = el;
  };

  const setMobileCardRef = (id: ProductKey) => (el: HTMLDivElement | null) => {
    mobileCardRefs.current[id] = el;
  };

  const animateBeams = Boolean(isInViewport && !prefersReducedMotion);

  const renderDesktopNode = (mod: EcosystemModule, index: number) => {
    const Icon = mod.icon;
    const isHovered = hoveredId === mod.id;
    const isDimmed = hoveredId !== null && !isHovered;

    return (
      <motion.div
        key={mod.id}
        ref={setDesktopCardRef(mod.id)}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={
          hasEntered || prefersReducedMotion
            ? { opacity: isDimmed ? 0.6 : 1, y: isHovered ? -3 : 0 }
            : { opacity: 0, y: 10 }
        }
        transition={{
          opacity: { duration: 0.35, delay: hasEntered ? 0 : 0.6 + index * 0.08 },
          y: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
        }}
        onMouseEnter={() => setHoveredId(mod.id)}
        onMouseLeave={() => setHoveredId(null)}
        onFocus={() => setHoveredId(mod.id)}
        onBlur={() => setHoveredId(null)}
        tabIndex={0}
        aria-label={mod.name}
        className="relative z-10 flex w-[92px] cursor-pointer flex-col items-center gap-2 text-center focus:outline-none"
      >
        {/* Square Glass Icon Tile (No Outer Box) */}
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-[10px] border backdrop-blur-md transition-all duration-200 ${
            isHovered
              ? "border-[#D4F478]/80 bg-[#D4F478]/18 text-[#D4F478] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_rgba(0,0,0,0.28)]"
              : "border-white/15 bg-white/[0.06] text-[#D4F478] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_12px_rgba(0,0,0,0.18)]"
          }`}
        >
          <Icon size={20} weight="regular" aria-hidden="true" />
        </span>

        {/* Product Name Below Without Box */}
        <span
          className={`font-heading text-[13px] font-medium leading-[1.2] transition-colors ${
            isHovered ? "text-[#D4F478]" : "text-[#F6F7F2]"
          }`}
        >
          {mod.name}
        </span>
      </motion.div>
    );
  };

  return (
    <div
      ref={rootRef}
      data-component="ConnectedEcosystem"
      className="relative w-full bg-[#0B241B]"
    >
      {/* Subtle Technical Dot-Grid + Soft Central Illumination */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(212, 244, 120, 0.08), transparent 55%), radial-gradient(rgba(162, 185, 171, 0.13) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 20px 20px",
        }}
        aria-hidden="true"
      />

      {/* ================= DESKTOP (>= md) ================= */}
      <div
        ref={desktopCanvasRef}
        className="relative hidden min-h-[360px] w-full flex-col justify-between py-2 md:flex"
      >
        <svg
          viewBox={`0 0 ${desktopSize.w} ${desktopSize.h}`}
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {desktopRoutes.map((route, idx) => {
            const mod = MODULES.find((m) => m.id === route.id)!;
            const isHovered = hoveredId === route.id;
            const isDimmed = hoveredId !== null && !isHovered;

            return (
              <g key={route.id}>
                <motion.path
                  d={route.d}
                  pathLength={100}
                  stroke={isHovered ? "#D4F478" : "#416354"}
                  strokeWidth={isHovered ? 1.6 : 1.2}
                  strokeOpacity={isDimmed ? 0.3 : isHovered ? 0.95 : 0.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={
                    hasEntered || prefersReducedMotion
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{
                    pathLength: { duration: 0.7, delay: 0.25 + idx * 0.06, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.25, delay: 0.25 },
                  }}
                />

                {animateBeams && (
                  <>
                    <motion.path
                      d={route.d}
                      pathLength={100}
                      stroke="#D4F478"
                      strokeWidth={isHovered ? 2.1 : 1.5}
                      strokeOpacity={isDimmed ? 0.15 : 0.4}
                      strokeLinecap="round"
                      strokeDasharray="16 120"
                      animate={{
                        strokeDashoffset: mod.bidirectional ? [-100, 20] : [20, -100],
                      }}
                      transition={{
                        duration: isHovered ? 1.6 : mod.duration,
                        repeat: Infinity,
                        repeatDelay: isHovered ? 0.2 : 0.85,
                        delay: isHovered ? 0 : mod.delay,
                        ease: "linear",
                      }}
                    />
                    <motion.path
                      d={route.d}
                      pathLength={100}
                      stroke="#D4F478"
                      strokeWidth={isHovered ? 2.3 : 1.9}
                      strokeOpacity={isDimmed ? 0.2 : 0.95}
                      strokeLinecap="round"
                      strokeDasharray="4 132"
                      animate={{
                        strokeDashoffset: mod.bidirectional ? [-100, 20] : [20, -100],
                      }}
                      transition={{
                        duration: isHovered ? 1.6 : mod.duration,
                        repeat: Infinity,
                        repeatDelay: isHovered ? 0.2 : 0.85,
                        delay: isHovered ? 0 : mod.delay,
                        ease: "linear",
                      }}
                    />
                  </>
                )}

                <circle
                  cx={route.start.x}
                  cy={route.start.y}
                  r={2.5}
                  fill={isHovered ? "#D4F478" : "#12372A"}
                  stroke={isHovered ? "#D4F478" : "#416354"}
                  strokeWidth={1.2}
                />

                <motion.circle
                  cx={route.end.x}
                  cy={route.end.y}
                  r={isHovered ? 4 : 3}
                  fill={isHovered ? "#D4F478" : "#1A3E2E"}
                  stroke={isHovered ? "#D4F478" : "#416354"}
                  strokeWidth={1.2}
                  animate={
                    animateBeams && !isHovered
                      ? {
                          fill: ["#1A3E2E", "#1A3E2E", "#D4F478", "#1A3E2E"],
                          stroke: ["#416354", "#416354", "#D4F478", "#416354"],
                        }
                      : undefined
                  }
                  transition={
                    animateBeams && !isHovered
                      ? {
                          duration: mod.duration + 0.85,
                          times: [0, 0.82, 0.91, 1],
                          repeat: Infinity,
                          delay: mod.delay,
                        }
                      : undefined
                  }
                />
              </g>
            );
          })}
        </svg>

        {/* TOP ROW: HRVeda, HTICall, HTIChat (Square glass icons + labels below) */}
        <div className="relative z-10 flex items-start justify-between px-4 lg:px-10">
          {renderDesktopNode(MODULES[0], 0)}
          {renderDesktopNode(MODULES[1], 1)}
          {renderDesktopNode(MODULES[2], 2)}
        </div>

        {/* CENTER: HTI One Glass Icon Hub (Slightly Larger, No Outer Box) */}
        <div className="relative z-10 my-10 flex justify-center">
          <motion.div
            ref={centralDesktopRef}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={
              hasEntered || prefersReducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.96 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <span
              ref={centralDesktopIconRef}
              className={`inline-flex h-16 w-16 items-center justify-center rounded-[14px] border backdrop-blur-md transition-colors duration-300 ${
                hoveredId
                  ? "border-[#D4F478]/85 bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_28px_rgba(0,0,0,0.3)]"
                  : "border-[#D4F478]/45 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_10px_24px_rgba(0,0,0,0.24)]"
              }`}
            >
              <HtiOneLogoMark className="h-9 w-9" />
            </span>
            <span className="font-heading text-[14px] font-medium leading-[1.2] text-[#F6F7F2]">
              HTI One
            </span>
          </motion.div>
        </div>

        {/* BOTTOM ROW: HTIOmni, HTICRM */}
        <div className="relative z-10 flex items-start justify-around px-10 lg:px-16">
          {renderDesktopNode(MODULES[3], 3)}
          {renderDesktopNode(MODULES[4], 4)}
        </div>
      </div>

      {/* ================= MOBILE (< md, ~390px) ================= */}
      <div
        ref={mobileCanvasRef}
        className="relative flex w-full flex-col gap-3 py-2 md:hidden"
      >
        <svg
          viewBox={`0 0 ${mobileSize.w} ${mobileSize.h}`}
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {mobileRoutes.map((route, idx) => (
            <g key={route.id}>
              <motion.path
                d={route.d}
                pathLength={100}
                stroke="#416354"
                strokeWidth={1.2}
                strokeOpacity={0.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={
                  hasEntered || prefersReducedMotion
                    ? { pathLength: 1, opacity: 1 }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={{ duration: 0.55, delay: 0.2 + idx * 0.05 }}
              />
              {animateBeams && (
                <motion.path
                  d={route.d}
                  pathLength={100}
                  stroke="#D4F478"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeDasharray="14 120"
                  animate={{ strokeDashoffset: [20, -100] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 0.8,
                    delay: idx * 0.4,
                    ease: "linear",
                  }}
                />
              )}
              <circle
                cx={route.end.x}
                cy={route.end.y}
                r={2.5}
                fill="#12372A"
                stroke="#D4F478"
                strokeWidth={1.2}
              />
            </g>
          ))}
        </svg>

        <div
          ref={centralMobileRef}
          className="relative z-10 flex items-center gap-3 py-1"
        >
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-[#D4F478]/45 bg-white/[0.08] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
            <HtiOneLogoMark className="h-7 w-7" />
          </span>
          <span className="font-heading text-[15px] font-medium text-[#F6F7F2]">
            HTI One
          </span>
        </div>

        <div className="relative z-10 flex flex-col gap-3 pl-7">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                ref={setMobileCardRef(mod.id)}
                className="flex items-center gap-3 py-1"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.06] text-[#D4F478] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="font-heading text-[14px] font-medium text-[#F6F7F2]">
                  {mod.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
