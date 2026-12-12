import React from "react";
import { cn } from "@/lib/cn";

export type SectionSurface =
  | "main"
  | "white"
  | "secondary"
  | "forest"
  | "deep-forest";

export type SectionSpacing = "default" | "compact" | "hero" | "none";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  sectionName?: string;
}

const surfaceClasses: Record<SectionSurface, string> = {
  main: "bg-bg-main text-text-primary",
  white: "bg-bg-white text-text-primary",
  secondary: "bg-bg-secondary text-text-primary",
  forest: "bg-forest text-text-on-forest",
  "deep-forest": "bg-deep-forest text-text-on-forest",
};

const spacingClasses: Record<SectionSpacing, string> = {
  default: "py-16 md:py-28 lg:py-[120px]",
  compact: "py-12 md:py-20",
  hero: "pt-12 pb-16 md:pt-20 md:pb-28",
  none: "py-0",
};

/**
 * Page section wrapper enforcing surface color hierarchy, responsive section
 * spacing (64–80px mobile, 112–128px desktop), and consistent 20px mobile padding.
 */
export function Section({
  surface = "main",
  spacing = "default",
  sectionName,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-section={sectionName}
      className={cn(
        "w-full px-5 md:px-8",
        surfaceClasses[surface],
        spacingClasses[spacing],
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
}

/**
 * Centered 1240px max-width layout container aligned to the 1440px desktop frame.
 */
export function Container({
  padded = false,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1240px]",
        padded && "px-5 md:px-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: "12" | "3" | "2" | "auto";
}

const gridColsMap: Record<NonNullable<GridProps["cols"]>, string> = {
  "12": "grid-cols-4 lg:grid-cols-12",
  "3": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  "2": "grid-cols-1 lg:grid-cols-2",
  auto: "grid-cols-1 md:grid-cols-12",
};

/**
 * Responsive layout grid: 4-column mobile, 12-column desktop with 24px gutter.
 */
export function Grid({
  cols = "12",
  className,
  children,
  ...props
}: GridProps) {
  return (
    <div
      className={cn("grid gap-4 md:gap-6", gridColsMap[cols], className)}
      {...props}
    >
      {children}
    </div>
  );
}
