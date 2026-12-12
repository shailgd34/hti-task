import React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "secondary-dark"
  | "forest"
  | "ghost";

export type ButtonSize = "md" | "lg";

export interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

type NativeButtonProps = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type LinkButtonProps = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-lime text-text-on-lime border border-transparent hover:bg-lime-hover active:bg-[#B8DB57] shadow-[var(--hti-shadow-xs)]",
  secondary:
    "bg-bg-white text-text-primary border border-border-default hover:bg-bg-secondary hover:border-border-strong shadow-[var(--hti-shadow-xs)]",
  "secondary-dark":
    "bg-forest-elevated text-text-on-forest border border-forest-border hover:bg-[#1E5341] hover:border-[#2C6551]",
  forest:
    "bg-forest text-text-on-forest border border-transparent hover:bg-deep-forest shadow-[var(--hti-shadow-xs)]",
  ghost:
    "bg-transparent text-text-primary border border-transparent hover:bg-bg-secondary",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "min-h-[48px] px-5 py-2.5 text-[15px] leading-[1.2] font-medium",
  lg: "min-h-[52px] px-6 py-3 text-[16px] leading-[1.2] font-medium",
};

/**
 * Primary and secondary CTA button component.
 * Enforces minimum 48px height, 10px radius, and accessible contrast across light & forest surfaces.
 */
export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[10px] font-sans transition-colors duration-150 cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className
  );

  const content = (
    <>
      {leftIcon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={(props as NativeButtonProps).type ?? "button"}
      className={classes}
      {...(props as NativeButtonProps)}
    >
      {content}
    </button>
  );
}
