import React from "react";
import { cn } from "@/lib/cn";

export type StatusTone = "success" | "ai" | "warning" | "error" | "neutral" | "dark";

export interface StatusIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTone;
  label: string;
  pulse?: boolean;
}

const toneClasses: Record<StatusTone, { container: string; dot: string }> = {
  success: {
    container: "bg-success-surface text-success border-[#C8E3D3]",
    dot: "bg-success",
  },
  ai: {
    container: "bg-lime text-text-on-lime border-[#BFE060]",
    dot: "bg-deep-forest",
  },
  warning: {
    container: "bg-warning-surface text-warning border-[#EAD6AC]",
    dot: "bg-warning",
  },
  error: {
    container: "bg-error-surface text-error border-[#F5C6C3]",
    dot: "bg-error",
  },
  neutral: {
    container: "bg-bg-secondary text-text-secondary border-border-default",
    dot: "bg-text-secondary",
  },
  dark: {
    container: "bg-forest-elevated text-text-on-forest border-forest-border",
    dot: "bg-lime",
  },
};

/**
 * Compact status indicator using 6px radius (avoiding pill-shaped clutter)
 * for workflow states, AI triggers, and live system telemetry.
 */
export function StatusIndicator({
  tone = "neutral",
  label,
  pulse = false,
  className,
  ...props
}: StatusIndicatorProps) {
  const styles = toneClasses[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-0.5 text-[12px] font-medium leading-[1.4] tracking-[0.01em] whitespace-nowrap",
        styles.container,
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-[2px] shrink-0",
          styles.dot,
          pulse && "animate-pulse"
        )}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
