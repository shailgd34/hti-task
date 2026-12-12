import React from "react";
import { cn } from "@/lib/cn";
import type { ProductKey } from "@/lib/tokens";

export type ProductIconKey = ProductKey | "htione";
export type ProductIconSize = "sm" | "md" | "lg";
export type ProductIconVariant = "forest" | "surface" | "lime" | "bare";

export interface ProductIconProps {
  product: ProductIconKey;
  size?: ProductIconSize;
  variant?: ProductIconVariant;
  className?: string;
}

const sizeClasses: Record<ProductIconSize, string> = {
  sm: "h-7 w-7 rounded-[6px]",
  md: "h-9 w-9 rounded-[8px]",
  lg: "h-11 w-11 rounded-[10px]",
};

const svgSizeClasses: Record<ProductIconSize, string> = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

const variantClasses: Record<ProductIconVariant, string> = {
  forest: "bg-forest text-lime border border-forest-border",
  surface: "bg-bg-secondary text-forest border border-border-default",
  lime: "bg-lime text-deep-forest border border-[#BFE060]",
  bare: "bg-transparent text-forest border-0",
};

function renderGeometricSymbol(product: ProductIconKey, svgClass: string) {
  switch (product) {
    case "htione":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <path
            d="M12 3.5L20 9.3L17 18.8H7L4 9.3L12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11.5" r="2" fill="currentColor" />
          <circle cx="12" cy="3.5" r="1.4" fill="currentColor" />
          <circle cx="20" cy="9.3" r="1.2" fill="currentColor" />
          <circle cx="17" cy="18.8" r="1.2" fill="currentColor" />
          <circle cx="7" cy="18.8" r="1.2" fill="currentColor" />
          <circle cx="4" cy="9.3" r="1.2" fill="currentColor" />
        </svg>
      );
    case "hrveda":
      // Structured candidate dossier + screening alignment lines
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <rect
            x="2.5"
            y="3.5"
            width="11"
            height="17"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="8" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5 14.5C5 13.1193 6.11929 12 7.5 12H8.5C9.88071 12 11 13.1193 11 14.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M16 7.5H21.5M16 12H21.5M16 16.5H19.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "hticall":
      // Precision acoustic ring + modulated voice bars
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7.5 11.5V12.5M10 8.5V15.5M12.5 6.5V17.5M15 9.5V14.5M17.5 11V13"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
    case "htichat":
      // Dual overlapping conversation planes (WhatsApp + Web)
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <path
            d="M3.5 5.5C3.5 4.67157 4.17157 4 5 4H15.5C16.3284 4 17 4.67157 17 5.5V12.5C17 13.3284 16.3284 14 15.5 14H8.5L4.5 17V14H5C4.17157 14 3.5 13.3284 3.5 12.5V5.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 17.5H16.5L19.5 20V17.5H20C20.5523 17.5 21 17.0523 21 16.5V9.5C21 8.94772 20.5523 8.5 20 8.5H17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7 8.5H13.5M7 11H11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "htiomni":
      // Orchestration hub branching into multi-channel nodes
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <rect
            x="3"
            y="9.5"
            width="5"
            height="5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="16"
            y="3.5"
            width="5"
            height="5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="16"
            y="15.5"
            width="5"
            height="5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8 12H12M12 12V6H16M12 12V18H16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "hticrm":
      // Stepped relationship pipeline with progression trajectory
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <rect
            x="3"
            y="4"
            width="4.5"
            height="16"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="9.75"
            y="4"
            width="4.5"
            height="11.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="16.5"
            y="4"
            width="4.5"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M5.25 17.5L12 13L18.75 8.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * Custom geometric HTI One product symbol family built for Figma SVG parity.
 */
export function ProductIcon({
  product,
  size = "md",
  variant = "forest",
  className,
}: ProductIconProps) {
  return (
    <div
      data-product-icon={product}
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        variant !== "bare" && sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {renderGeometricSymbol(product, svgSizeClasses[size])}
    </div>
  );
}
