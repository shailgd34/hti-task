import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type TextLinkTone = "default" | "forest" | "on-forest" | "muted";

export interface TextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  tone?: TextLinkTone;
  withArrow?: boolean;
  underline?: boolean;
}

const toneStyles: Record<TextLinkTone, string> = {
  default: "text-text-primary hover:text-forest",
  forest: "text-forest hover:text-deep-forest",
  "on-forest": "text-lime hover:text-lime-hover",
  muted: "text-text-secondary hover:text-text-primary",
};

/**
 * Editorial text link with optional trailing arrow micro-interaction.
 */
export function TextLink({
  href,
  tone = "forest",
  withArrow = false,
  underline = false,
  className,
  children,
  ...props
}: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-[15px] font-medium leading-[1.4] transition-colors duration-150",
        underline && "underline underline-offset-4 decoration-border-strong",
        toneStyles[tone],
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
