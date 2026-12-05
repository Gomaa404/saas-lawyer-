"use client";

import React from "react";
import { cn } from "cn";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function J2FormField({
  id,
  label,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full flex-col gap-[6px]", className)}>
      <Label
        htmlFor={id}
        className="text-[13px] font-bold leading-[18px] text-ink"
      >
        {label}
      </Label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-[12px] font-semibold leading-[17px] text-critical"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-[12px] font-normal leading-[17px] text-j2-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const J2Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<typeof Input> & { hasError?: boolean }
>(({ className, hasError, ...props }, ref) => (
  <Input
    ref={ref}
    aria-invalid={hasError || undefined}
    className={cn(
      "h-[42px] w-full rounded-[12px] border border-line bg-raised px-[16px] py-[10px] text-start text-[14px] font-bold leading-[20px] text-ink placeholder:font-normal placeholder:text-j2-muted focus-visible:border-firm focus-visible:ring-2 focus-visible:ring-firm/20",
      hasError &&
        "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
      className
    )}
    {...props}
  />
));
J2Input.displayName = "J2Input";

export const J2Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<typeof Textarea> & { hasError?: boolean }
>(({ className, hasError, ...props }, ref) => (
  <Textarea
    ref={ref}
    aria-invalid={hasError || undefined}
    className={cn(
      "min-h-[88px] w-full rounded-[12px] border border-line bg-raised px-[16px] py-[10px] text-start text-[14px] font-bold leading-[20px] text-ink placeholder:font-normal placeholder:text-j2-muted focus-visible:border-firm focus-visible:ring-2 focus-visible:ring-firm/20",
      hasError &&
        "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
      className
    )}
    {...props}
  />
));
J2Textarea.displayName = "J2Textarea";
