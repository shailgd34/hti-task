import React from "react";
import { cn } from "@/lib/cn";

export interface InputFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  success?: string;
  leftIcon?: React.ReactNode;
}

/**
 * Accessible form input enforcing 48px minimum height, 10px radius,
 * crisp 1px border, and semantic validation states.
 */
export function InputField({
  label,
  hint,
  error,
  success,
  leftIcon,
  id,
  className,
  ...props
}: InputFieldProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const hasError = Boolean(error);
  const hasSuccess = !hasError && Boolean(success);

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className="text-[14px] font-medium leading-[1.4] text-text-primary"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className="pointer-events-none absolute left-3.5 flex items-center text-text-secondary"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={hasError || undefined}
          className={cn(
            "min-h-[48px] w-full rounded-[10px] border bg-bg-white px-3.5 py-2.5 text-[15px] text-text-primary placeholder:text-text-secondary/70 transition-colors duration-150 focus:outline-none",
            Boolean(leftIcon) && "pl-10",
            hasError
              ? "border-error focus:border-error"
              : hasSuccess
              ? "border-success focus:border-success"
              : "border-border-default hover:border-border-strong focus:border-forest",
            className
          )}
          {...props}
        />
      </div>

      {error && (
        <p className="text-[13px] font-medium text-error" role="alert">
          {error}
        </p>
      )}
      {!error && success && (
        <p className="text-[13px] font-medium text-success">{success}</p>
      )}
      {!error && !success && hint && (
        <p className="text-[13px] text-text-secondary">{hint}</p>
      )}
    </div>
  );
}
