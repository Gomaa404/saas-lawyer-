"use client";

import React from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCwIcon } from "lucide-react";

/* ==========================================================================
   J2Button — Wraps shadcn/ui Button with Jam3tak 02 geometry & role tokens
   ========================================================================== */
export interface J2ButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "variant"> {
  j2Variant?: "outline" | "firm" | "admin" | "critical";
}

export function J2Button({
  j2Variant = "outline",
  className,
  children,
  ...props
}: J2ButtonProps) {
  const variantClasses = {
    outline:
      "bg-surface text-ink border border-line hover:bg-raised hover:text-ink shadow-none",
    firm: "bg-identity-accent text-identity-on-accent border border-transparent hover:opacity-90 shadow-none",
    admin:
      "bg-admin text-on-admin border border-transparent hover:opacity-90 shadow-none",
    critical:
      "bg-critical-soft text-critical border border-transparent hover:opacity-90 shadow-none",
  }[j2Variant];

  return (
    <Button
      variant={j2Variant === "outline" ? "outline" : "default"}
      className={cn(
        "h-auto min-h-[40px] cursor-pointer rounded-[12px] px-[16px] py-[10px] text-[14px] font-bold leading-[20px] transition-colors",
        variantClasses,
        className
      )}
      {...props}
    >
      {children}
    </Button>
  );
}

/* ==========================================================================
   J2RefreshButton — Consistent top-bar refresh action with spinning feedback
   ========================================================================== */
export function J2RefreshButton({
  isAr,
  refreshing = false,
  onRefresh,
  className,
}: {
  isAr: boolean;
  refreshing?: boolean;
  onRefresh: () => void;
  className?: string;
}) {
  return (
    <J2Button
      type="button"
      onClick={onRefresh}
      disabled={refreshing}
      aria-label={isAr ? "تحديث البيانات" : "Refresh data"}
      className={cn("gap-1.5 px-[12px]", className)}
    >
      <RefreshCwIcon className={cn("size-4", refreshing && "animate-spin")} />
      <span>{isAr ? "تحديث" : "Refresh"}</span>
    </J2Button>
  );
}

/* ==========================================================================
   J2Status — Wraps shadcn/ui Badge with Jam3tak pill status semantics
   ========================================================================== */
export type J2StatusTone = "positive" | "neutral" | "attention" | "critical";

export function J2Status({
  tone = "neutral",
  className,
  children,
}: {
  tone?: J2StatusTone;
  className?: string;
  children: React.ReactNode;
}) {
  const toneClasses: Record<J2StatusTone, string> = {
    positive: "bg-success-soft text-success border-transparent",
    neutral: "bg-j2-neutral text-j2-muted border-transparent",
    attention: "bg-admin-soft text-admin border-transparent",
    critical: "bg-critical-soft text-critical border-transparent",
  };

  return (
    <Badge
      variant="secondary"
      className={cn(
        "h-auto rounded-[99px] px-[10px] py-[5px] text-[12px] font-bold leading-[17px]",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </Badge>
  );
}

/* ==========================================================================
   J2BrandMark — Exact Jam3tak # Grid SVG or custom uploaded Firm logo
   ========================================================================== */
export function J2BrandMark({
  tone = "admin",
  size = "md",
  logoUrl,
}: {
  tone?: "admin" | "firm";
  size?: "sm" | "md" | "lg";
  logoUrl?: string | null;
}) {
  const boxSize =
    size === "sm"
      ? "size-[32px] p-[6px] rounded-[8px]"
      : size === "lg"
      ? "size-[38px] p-[9px] rounded-[12px]"
      : "size-[34px] p-[8px] rounded-[12px]";

  const iconSize = size === "lg" ? 20 : 18;
  const bgClass = tone === "firm" ? "bg-identity-accent" : "bg-admin";

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden",
        boxSize,
        bgClass
      )}
    >
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoUrl}
          alt=""
          width={iconSize}
          height={iconSize}
          className="object-contain"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={size === "lg" ? "/assets/figma/9b850.svg" : "/assets/figma/6ff3a.svg"}
          alt=""
          width={iconSize}
          height={iconSize}
        />
      )}
    </div>
  );
}

/* ==========================================================================
   J2KpiCard — Metric summary card matching Figma KPI layout
   ========================================================================== */
export function J2KpiCard({
  label,
  value,
  subtext,
  badgeText,
  badgeTone = "positive",
  iconSrc,
  icon,
  tone = "firm",
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  subtext?: string;
  badgeText?: string;
  badgeTone?: "positive" | "neutral" | "attention" | "critical";
  iconSrc?: string;
  icon?: React.ReactNode;
  tone?: "firm" | "admin";
}) {
  return (
    <div className="flex flex-1 min-w-0 flex-col gap-[6px] rounded-[16px] border border-line/85 bg-surface px-[18px] py-[16px] transition-colors hover:border-ink/15">
      <div className="flex items-center justify-between gap-[8px]">
        <p className="text-[13px] font-bold leading-[18px] text-j2-muted">
          {label}
        </p>
        {icon ? (
          <div
            className={cn(
              "flex size-[34px] shrink-0 items-center justify-center rounded-[10px]",
              tone === "admin"
                ? "bg-admin-soft text-admin"
                : "bg-identity-tint text-identity-accent"
            )}
          >
            {icon}
          </div>
        ) : iconSrc ? (
          <div className="flex size-[34px] shrink-0 items-center justify-center rounded-[10px] border border-line/60 bg-raised">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iconSrc} alt="" width={16} height={16} className="shrink-0 dark:brightness-125" />
          </div>
        ) : null}
      </div>
      <div className="flex items-baseline justify-between gap-[8px]">
        <p className="font-latin text-[32px] font-bold tabular-nums leading-[42px] text-ink">
          {value}
        </p>
        {badgeText && (
          <J2Status tone={badgeTone} className="font-latin px-[8px] py-[3px] text-[11px]">
            {badgeText}
          </J2Status>
        )}
      </div>
      {subtext && (
        <p className="text-[12px] font-normal leading-[17px] text-j2-muted">
          {subtext}
        </p>
      )}
    </div>
  );
}

/* ==========================================================================
   J2BarChart — 6-bar horizontal-month chart matching Figma proportions + ARIA
   ========================================================================== */
export interface BarDatum {
  label: string;
  value: number;
  active?: boolean;
}

export function J2BarChart({
  title,
  subtitle,
  data,
  tone = "firm",
}: {
  title: string;
  subtitle: string;
  data: BarDatum[];
  tone?: "firm" | "admin";
}) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex flex-1 min-w-0 flex-col gap-[6px] rounded-[16px] border border-line bg-surface px-[18px] py-[14px]">
      <p className="text-[18px] font-bold leading-[25px] text-ink">{title}</p>
      <p className="text-[12px] font-normal leading-[17px] text-j2-muted">
        {subtitle}
      </p>
      <div
        className="mt-2 flex items-end gap-[14px] pt-2"
        role="img"
        aria-label={`${title}: ${data.map((d) => `${d.label} ${d.value}`).join(", ")}`}
      >
        {data.map((d, idx) => {
          const isHighlight = d.active ?? idx === data.length - 1;
          const heightPx = d.value === 0 ? 2 : Math.max(8, Math.round((d.value / maxVal) * 72));
          const barBg =
            tone === "admin"
              ? isHighlight
                ? "bg-admin"
                : "bg-admin-soft"
              : isHighlight
              ? "bg-identity-accent"
              : "bg-identity-tint";

          return (
            <div
              key={d.label}
              className="flex flex-1 min-w-0 flex-col items-center gap-[4px]"
            >
              <span className="text-[12px] font-bold leading-[17px] text-ink">
                {d.value}
              </span>
              <div className="flex h-[72px] w-full items-end">
                <div
                  className={cn("w-full rounded-[8px] transition-all", barBg)}
                  style={{ height: `${heightPx}px` }}
                />
              </div>
              <span className="text-[12px] font-normal leading-[17px] text-j2-muted">
                {d.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   J2HeroBanner — Workspace & Journey rounded-[24px] hero banner
   ========================================================================== */
export function J2HeroBanner({
  eyebrow,
  title,
  subtitle,
  tone = "firm",
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  tone?: "firm" | "admin";
  action?: React.ReactNode;
}) {
  const bg = tone === "firm" ? "bg-identity-hero" : "bg-admin-hero";
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-[6px] rounded-[24px] px-[26px] py-[20px]",
        bg
      )}
    >
      <div className="flex items-center justify-between gap-[12px]">
        <p
          dir="ltr"
          className="font-latin text-[12px] font-bold leading-[17px] text-hero-muted"
        >
          {eyebrow}
        </p>
        {action}
      </div>
      <h1 className="text-[36px] font-bold leading-[49px] text-on-hero max-sm:text-[28px] max-sm:leading-[38px]">
        {title}
      </h1>
      <p className="text-[15px] font-normal leading-[21px] text-hero-muted">
        {subtitle}
      </p>
    </div>
  );
}

/* ==========================================================================
   J2PageHeader — Clean compact workspace page heading without heavy hero box
   ========================================================================== */
export function J2PageHeader({
  title,
  subtitle,
  action,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-[12px]",
        className
      )}
    >
      <div className="flex min-w-0 flex-col gap-[4px]">
        <h1 className="text-[30px] font-bold leading-[40px] text-ink max-sm:text-[24px] max-sm:leading-[32px]">
          {title}
        </h1>
        {subtitle ? (
          <p className="text-[14px] font-normal leading-[20px] text-j2-muted">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className="flex shrink-0 flex-wrap items-center gap-[8px]">
          {action}
        </div>
      ) : null}
    </div>
  );
}

/* ==========================================================================
   J2RiyalIcon & J2Price — Official SAMA Saudi Riyal currency glyph + helper
   ========================================================================== */
export function J2RiyalIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-label="SAR"
      role="img"
      className={cn(
        "inline-block size-[0.9em] shrink-0 align-[-0.1em]",
        className
      )}
    >
      <path
        d="M4.3 18.55L9.45 17.44C10.12 17.29 10.6 16.7 10.6 16.01V3.85M14.4 4.8V16.01L20 14.84M5.05 14.08L20 10.96M13.75 20.05L20 18.74"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function J2Price({
  amount,
  isAr = true,
  prefix,
  suffix,
  className,
  iconClassName,
}: {
  amount: string | number;
  isAr?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-[0.26em] tabular-nums",
        className
      )}
    >
      {prefix ? <span>{prefix}</span> : null}
      {isAr ? (
        <>
          <span dir="ltr" className="font-latin">
            {amount}
          </span>
          <J2RiyalIcon className={iconClassName} />
        </>
      ) : (
        <>
          <J2RiyalIcon className={iconClassName} />
          <span dir="ltr" className="font-latin">
            {amount}
          </span>
        </>
      )}
      {suffix ? <span>{suffix}</span> : null}
    </span>
  );
}
