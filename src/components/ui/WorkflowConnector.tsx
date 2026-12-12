"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowRight, ArrowDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface WorkflowConnectorProps {
  direction?: "horizontal" | "vertical";
  label?: string;
  aiHighlighted?: boolean;
  animated?: boolean;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Directional connector linking HTI One products or workflow steps.
 * Supports controlled lime AI workflow highlights and subtle signal motion.
 */
export function WorkflowConnector({
  direction = "horizontal",
  label,
  aiHighlighted = false,
  animated = true,
  tone = "light",
  className,
}: WorkflowConnectorProps) {
  const prefersReducedMotion = useReducedMotion();
  const isVertical = direction === "vertical";
  const isDark = tone === "dark";

  return (
    <div
      data-workflow-connector
      className={cn(
        "flex items-center justify-center gap-2",
        isVertical ? "flex-col py-2" : "flex-row px-1",
        className
      )}
    >
      {/* Leading hairline */}
      <div
        className={cn(
          "relative overflow-hidden",
          isVertical ? "h-5 w-px" : "h-px min-w-[24px] flex-1",
          isDark ? "bg-forest-border" : "bg-border-strong"
        )}
      >
        {animated && !prefersReducedMotion && (
          <motion.span
            className={cn(
              "absolute rounded-full",
              isVertical ? "left-0 h-3 w-px" : "top-0 h-px w-4",
              aiHighlighted ? "bg-lime" : isDark ? "bg-lime/80" : "bg-forest"
            )}
            animate={
              isVertical
                ? { y: ["-12px", "28px"] }
                : { x: ["-16px", "48px"] }
            }
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}
      </div>

      {/* Connector Label or Node */}
      {label ? (
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-[6px] border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
            aiHighlighted
              ? "border-[#BFE060] bg-lime text-deep-forest"
              : isDark
              ? "border-forest-border bg-forest-elevated text-text-on-forest-muted"
              : "border-border-default bg-bg-white text-text-secondary"
          )}
        >
          {aiHighlighted && <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />}
          <span>{label}</span>
        </span>
      ) : (
        <span
          className={cn(
            "inline-flex h-6 w-6 items-center justify-center rounded-[6px] border",
            aiHighlighted
              ? "border-[#BFE060] bg-lime text-deep-forest"
              : isDark
              ? "border-forest-border bg-forest-elevated text-text-on-forest-muted"
              : "border-border-default bg-bg-white text-text-secondary"
          )}
          aria-hidden="true"
        >
          {isVertical ? (
            <ArrowDown className="h-3.5 w-3.5" />
          ) : (
            <ArrowRight className="h-3.5 w-3.5" />
          )}
        </span>
      )}

      {/* Trailing hairline */}
      <div
        className={cn(
          isVertical ? "h-5 w-px" : "h-px min-w-[24px] flex-1",
          isDark ? "bg-forest-border" : "bg-border-strong"
        )}
      />
    </div>
  );
}
