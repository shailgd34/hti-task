import React from "react";
import { cn } from "@/lib/cn";

export type EyebrowTone = "default" | "forest" | "lime" | "on-forest";

export interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: EyebrowTone;
  framed?: boolean;
  dot?: boolean;
}

const eyebrowToneClasses: Record<EyebrowTone, string> = {
  default: "text-text-secondary",
  forest: "text-forest",
  lime: "text-deep-forest bg-lime border-transparent",
  "on-forest": "text-lime",
};

/**
 * 12px uppercase tracked eyebrow label used above section headings and product panels.
 */
export function Eyebrow({
  tone = "forest",
  framed = false,
  dot = false,
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "type-eyebrow inline-flex items-center gap-2",
        framed &&
          "rounded-[6px] border border-border-default bg-bg-white px-2.5 py-1",
        framed && tone === "on-forest" && "border-forest-border bg-forest-elevated",
        eyebrowToneClasses[tone],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-[2px] shrink-0",
            tone === "on-forest" ? "bg-lime" : "bg-forest"
          )}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </div>
  );
}

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "display" | "h1" | "h2" | "h3";
  align?: "left" | "center";
  tone?: "light" | "dark";
  maxWidthClass?: string;
  className?: string;
  action?: React.ReactNode;
}

const headingClassMap: Record<NonNullable<SectionHeadingProps["as"]>, string> = {
  display: "type-display",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
};

/**
 * Structured editorial section heading combining Eyebrow, Manrope title,
 * and optional Inter lead paragraph.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  align = "left",
  tone = "light",
  maxWidthClass = "max-w-[720px]",
  className,
  action,
}: SectionHeadingProps) {
  const Tag = as === "display" ? "h1" : as;
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCentered ? "items-center text-center mx-auto" : "items-start text-left",
        maxWidthClass,
        className
      )}
    >
      {eyebrow && (
        <Eyebrow tone={isDark ? "on-forest" : "forest"} dot>
          {eyebrow}
        </Eyebrow>
      )}
      <Tag
        className={cn(
          headingClassMap[as],
          isDark ? "text-text-on-forest" : "text-text-primary"
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "type-body-lg max-w-[620px]",
            isDark ? "text-text-on-forest-muted" : "text-text-secondary"
          )}
        >
          {description}
        </p>
      )}
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
