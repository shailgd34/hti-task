import React from "react";
import { cn } from "@/lib/cn";
import type { ProductKey } from "@/lib/tokens";
import { ProductIcon } from "./ProductIcon";
import { StatusIndicator, type StatusTone } from "./StatusIndicator";
import { TextLink } from "./TextLink";

export interface ProductCardProps {
  product: ProductKey;
  name: string;
  tagline: string;
  description: string;
  statusLabel?: string;
  statusTone?: StatusTone;
  tone?: "light" | "dark";
  href?: string;
  linkLabel?: string;
  preview?: React.ReactNode;
  className?: string;
}

/**
 * Reusable product card (16px radius, subtle border, Auto-Layout friendly structure)
 * showcasing an HTI One module with optional structured SaaS interface preview.
 */
export function ProductCard({
  product,
  name,
  tagline,
  description,
  statusLabel,
  statusTone = "neutral",
  tone = "light",
  href,
  linkLabel = "Explore workflow",
  preview,
  className,
}: ProductCardProps) {
  const isDark = tone === "dark";

  return (
    <article
      data-product-card={product}
      className={cn(
        "flex flex-col justify-between gap-6 rounded-[16px] border p-6 transition-colors duration-150",
        isDark
          ? "bg-forest-elevated border-forest-border text-text-on-forest hover:border-[#2E6753]"
          : "bg-bg-white border-border-default text-text-primary shadow-[var(--hti-shadow-xs)] hover:border-border-strong",
        className
      )}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <ProductIcon
            product={product}
            size="md"
            variant={isDark ? "lime" : "forest"}
          />
          {statusLabel && (
            <StatusIndicator
              tone={isDark && statusTone === "neutral" ? "dark" : statusTone}
              label={statusLabel}
            />
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline gap-2">
            <h3 className="font-heading text-[20px] font-semibold leading-[1.3] tracking-[-0.015em]">
              {name}
            </h3>
          </div>
          <p
            className={cn(
              "text-[14px] font-medium leading-[1.4]",
              isDark ? "text-lime" : "text-forest"
            )}
          >
            {tagline}
          </p>
          <p
            className={cn(
              "type-small pt-1",
              isDark ? "text-text-on-forest-muted" : "text-text-secondary"
            )}
          >
            {description}
          </p>
        </div>

        {preview && (
          <div
            className={cn(
              "rounded-[12px] border p-3",
              isDark
                ? "border-forest-border bg-deep-forest"
                : "border-border-default bg-bg-main"
            )}
          >
            {preview}
          </div>
        )}
      </div>

      {href && (
        <div
          className={cn(
            "pt-4 border-t",
            isDark ? "border-forest-border" : "border-border-default"
          )}
        >
          <TextLink
            href={href}
            tone={isDark ? "on-forest" : "forest"}
            withArrow
          >
            {linkLabel}
          </TextLink>
        </div>
      )}
    </article>
  );
}
