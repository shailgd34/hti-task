"use client";

import React from "react";
import {
  Users,
  Phone,
  MessageCircle,
  GitBranch,
  Kanban,
  ArrowRight,
} from "lucide-react";
import type { ProductIdV2 } from "@/lib/tokens-v2";

/**
 * Container aligned to Axnix 1140px-1200px editorial proportions across desktop/tablet/mobile.
 */
export function ContainerV2({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1420px] px-5 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Official HTI One geometric pentagon logo adapted cleanly to the Axnix black + emerald/lime visual system.
 */
export function HtiOneMarkV2({
  theme = "light",
  size = 34,
}: {
  theme?: "light" | "dark";
  size?: number;
}) {
  const bg = theme === "light" ? "#FF6B35" : "#111111";
  const ringStroke = "#FFFFFF";
  const innerLine = "rgba(255,255,255,0.68)";
  const accent = theme === "light" ? "#FFF5ED" : "#FF9F68";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="16" cy="16" r="16" fill={bg} />
      <path
        d="M16 7L24.5 13.2L21.3 23.2H10.7L7.5 13.2L16 7Z"
        stroke={ringStroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M16 7V15.5M24.5 13.2L16 15.5M21.3 23.2L16 15.5M10.7 23.2L16 15.5M7.5 13.2L16 15.5"
        stroke={innerLine}
        strokeWidth="1.15"
      />
      <circle cx="16" cy="7" r="1.8" fill={accent} />
      <circle cx="24.5" cy="13.2" r="1.4" fill={ringStroke} />
      <circle cx="21.3" cy="23.2" r="1.4" fill={ringStroke} />
      <circle cx="10.7" cy="23.2" r="1.4" fill={ringStroke} />
      <circle cx="7.5" cy="13.2" r="1.4" fill={ringStroke} />
      <circle cx="16" cy="15.5" r="2.2" fill={accent} />
    </svg>
  );
}

/**
 * Product-specific icon tile styled harmoniously to Axnix light surfaces + accessible emerald green stroke.
 */
export function ProductIconV2({
  productId,
  size = "md",
}: {
  productId: ProductIdV2;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "sm"
      ? "h-8 w-8 rounded-[8px]"
      : size === "lg"
      ? "h-11 w-11 rounded-[12px]"
      : "h-10 w-10 rounded-[10px]";
  const iconDims = size === "sm" ? 16 : size === "lg" ? 21 : 19;

  const IconComp =
    productId === "hrveda"
      ? Users
      : productId === "hticall"
      ? Phone
      : productId === "htichat"
      ? MessageCircle
      : productId === "htiomni"
      ? GitBranch
      : Kanban;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-[#FFD1B3] bg-[#FFF5ED] text-[#C2410C] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] ${dims}`}
      aria-hidden="true"
    >
      <IconComp size={iconDims} strokeWidth={1.9} />
    </span>
  );
}

/**
 * Vertical dual-layer roll text extracted from Axnix header links and CTA buttons.
 */
export function RollLabel({ label }: { label: string }) {
  return (
    <span className="ax-roll-group">
      <span className="ax-roll-primary">{label}</span>
      <span aria-hidden="true" className="ax-roll-clone">
        {label}
      </span>
    </span>
  );
}

export type ButtonVariantV2 =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "inverse"
  | "inverse-outline";

export type ButtonSizeV2 = "sm" | "md" | "lg";

interface ButtonV2Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariantV2;
  size?: ButtonSizeV2;
  withArrow?: boolean;
  fullWidthMobile?: boolean;
  rollHover?: boolean;
}

export function ButtonV2({
  variant = "primary",
  size = "md",
  withArrow = false,
  fullWidthMobile = false,
  rollHover = true,
  className = "",
  children,
  ...props
}: ButtonV2Props) {
  const variantClasses: Record<ButtonVariantV2, string> = {
    primary:
      "bg-[#111111] text-white hover:bg-[#262626] shadow-[0_1px_2px_rgba(17,17,17,0.08)]",
    secondary:
      "bg-[#111111] text-white hover:bg-[#262626]",
    outline:
      "bg-white text-[#111111] border border-[#E5E5E5] hover:border-[#FFD1B3] hover:bg-[#FFF5ED]/60",
    ghost:
      "bg-transparent text-[#525252] hover:bg-[#FFF5ED]/80 hover:text-[#111111]",
    inverse:
      "bg-white text-[#111111] hover:bg-[#FFF5ED]",
    "inverse-outline":
      "bg-transparent text-white border border-white/30 hover:border-white/70",
  };

  const sizeClasses: Record<ButtonSizeV2, string> = {
    sm: "min-h-[40px] px-4 py-2 text-[14px]",
    md: "min-h-[42px] px-5 py-2 text-[15px] tracking-[-0.02em]",
    lg: "min-h-[46px] px-6 py-2.5 text-[16px] tracking-[-0.02em]",
  };

  return (
    <button
      type={props.type ?? "button"}
      className={`group inline-flex items-center justify-center gap-2 rounded-[30px] font-medium leading-[22.4px] transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed disabled:bg-[#E5E5E5] disabled:text-[#737373] ${variantClasses[variant]} ${sizeClasses[size]} ${
        fullWidthMobile ? "w-full sm:w-auto" : ""
      } ${className}`}
      {...props}
    >
      {rollHover && typeof children === "string" ? (
        <RollLabel label={children} />
      ) : (
        <span>{children}</span>
      )}
      {withArrow && <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />}
    </button>
  );
}

export function SectionHeaderV2({
  eyebrow,
  heading,
  description,
  align = "left",
  dark = false,
  className = "",
}: {
  eyebrow: string;
  heading: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${
        align === "center" ? "mx-auto max-w-[760px] text-center" : "max-w-[680px]"
      } ${className}`}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[13px] font-medium tracking-[-0.01em] ${
          dark
            ? "border-white/15 bg-white/10 text-white"
            : "border-[#E5E5E5] bg-white text-[#111111]"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#FF6B35]" />
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-[32px] leading-[1.15] font-medium tracking-[-0.02em] md:text-[48px] ${
          dark ? "text-white" : "text-[#111111]"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[17px] leading-[1.6] ${
            dark ? "text-[#A1A1AA]" : "text-[#525252]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
