import React from "react";
import { cn } from "@/lib/cn";
import { StatusIndicator, type StatusTone } from "./StatusIndicator";

export interface DashboardContainerProps {
  title: string;
  subtitle?: string;
  statusLabel?: string;
  statusTone?: StatusTone;
  theme?: "light" | "forest";
  headerRight?: React.ReactNode;
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Structured HTML SaaS console container (20px radius, 1px hairline border, controlled shadow).
 * Built purely with semantic HTML and Flexbox/Grid so Figma MCP captures editable layers.
 */
export function DashboardContainer({
  title,
  subtitle,
  statusLabel,
  statusTone = "success",
  theme = "light",
  headerRight,
  sidebar,
  children,
  className,
}: DashboardContainerProps) {
  const isForest = theme === "forest";

  return (
    <div
      data-dashboard-container
      className={cn(
        "w-full overflow-hidden rounded-[20px] border",
        isForest
          ? "bg-deep-forest border-forest-border text-text-on-forest shadow-[var(--hti-shadow-lg)]"
          : "bg-bg-white border-border-default text-text-primary shadow-[var(--hti-shadow-md)]",
        className
      )}
    >
      {/* Console Top Chrome Bar */}
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 md:px-6",
          isForest
            ? "border-forest-border bg-forest"
            : "border-border-default bg-bg-main"
        )}
      >
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-[6px] text-[11px] font-semibold",
              isForest ? "bg-lime text-deep-forest" : "bg-forest text-lime"
            )}
            aria-hidden="true"
          >
            H
          </div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-heading text-[14px] font-semibold tracking-[-0.01em]">
              {title}
            </span>
            {subtitle && (
              <span
                className={cn(
                  "text-[12px]",
                  isForest ? "text-text-on-forest-muted" : "text-text-secondary"
                )}
              >
                {subtitle}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {statusLabel && (
            <StatusIndicator tone={statusTone} label={statusLabel} />
          )}
          {headerRight}
        </div>
      </div>

      {/* Console Body */}
      <div className={cn("grid", sidebar ? "grid-cols-1 md:grid-cols-[220px_1fr]" : "grid-cols-1")}>
        {sidebar && (
          <aside
            className={cn(
              "border-b md:border-b-0 md:border-r p-4",
              isForest
                ? "border-forest-border bg-[#0F2E23]"
                : "border-border-default bg-bg-main/60"
            )}
          >
            {sidebar}
          </aside>
        )}
        <div className="p-4 md:p-6">{children}</div>
      </div>
    </div>
  );
}
