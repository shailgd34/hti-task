import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface NavItemProps {
  label: string;
  href?: string;
  active?: boolean;
  hasDropdown?: boolean;
  tone?: "light" | "dark";
  onClick?: () => void;
  className?: string;
}

/**
 * Header and drawer navigation item with crisp active state and accessible hit area.
 */
export function NavItem({
  label,
  href,
  active = false,
  hasDropdown = false,
  tone = "light",
  onClick,
  className,
}: NavItemProps) {
  const isDark = tone === "dark";

  const classes = cn(
    "inline-flex items-center gap-1.5 rounded-[8px] px-3 py-2 text-[14px] font-medium leading-[1.4] transition-colors duration-150 whitespace-nowrap cursor-pointer",
    isDark
      ? active
        ? "bg-forest-elevated text-lime"
        : "text-text-on-forest-muted hover:bg-forest-elevated hover:text-text-on-forest"
      : active
      ? "bg-bg-secondary text-forest"
      : "text-text-secondary hover:bg-bg-secondary/70 hover:text-text-primary",
    className
  );

  const inner = (
    <>
      <span>{label}</span>
      {hasDropdown && (
        <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={classes}
        onClick={onClick}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
