"use client";

import React from "react";
import { cn } from "cn";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Refined Qadayana Transition & Loading Screen — minimal open canvas,
 * subtle emerald ambient glow, architectural balance emblem, and fluid progress beam.
 */
export function J2JusticeLoader({
  tone = "firm",
  title,
  subtitle,
  action,
  fullscreen = true,
  className,
}: {
  tone?: "firm" | "admin";
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  fullscreen?: boolean;
  className?: string;
}) {
  const isAdmin = tone === "admin";

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        fullscreen
          ? "fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas/95 px-[24px] py-[24px] backdrop-blur-lg"
          : "relative flex min-h-[340px] flex-col items-center justify-center px-[24px] py-[24px]",
        className
      )}
    >
      {/* Subtle ambient radial tint directly on canvas — no clumsy outer box */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute size-[340px] rounded-full opacity-20 blur-3xl",
          isAdmin ? "bg-admin" : "bg-identity-accent"
        )}
      />

      <div className="relative z-10 flex w-full max-w-[380px] flex-col items-center gap-[22px] text-center">
        {/* Clean Qadayana Balance Monogram with Calm Breathing Halo */}
        <div className="relative flex size-[88px] items-center justify-center">
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 animate-pulse rounded-[24px] opacity-25",
              isAdmin ? "bg-admin-soft ring-1 ring-admin/30" : "bg-identity-tint ring-1 ring-identity-accent/30"
            )}
          />
          <div
            className={cn(
              "relative flex size-[68px] items-center justify-center rounded-[20px] shadow-sm",
              isAdmin
                ? "bg-admin text-on-admin"
                : "bg-identity-accent text-identity-on-accent"
            )}
          >
            <svg
              viewBox="0 0 120 120"
              width="38"
              height="38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M42 98H78M52 91H68M60 22V91"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="60" cy="20" r="5" fill="currentColor" />
              <g className="j2-scale-beam">
                <path
                  d="M22 33H98"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="33" r="5" fill="currentColor" />
              </g>
              <g className="j2-scale-pan-left">
                <path
                  d="M25 35L15 62H35L25 35Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 62C12 69.5 18 74 25 74C32 74 38 69.5 38 62H12Z"
                  fill="currentColor"
                  fillOpacity="0.28"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </g>
              <g className="j2-scale-pan-right">
                <path
                  d="M95 35L85 62H105L95 35Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M82 62C82 69.5 88 74 95 74C102 74 108 69.5 108 62H82Z"
                  fill="currentColor"
                  fillOpacity="0.28"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Crisp Editorial Copy + Sleek Hairline Progress Beam */}
        <div className="flex flex-col items-center gap-[8px]">
          <h2 className="text-[21px] font-bold leading-[29px] tracking-tight text-ink">
            {title}
          </h2>
          {subtitle && (
            <p className="max-w-[320px] text-[13.5px] leading-[21px] text-j2-muted">
              {subtitle}
            </p>
          )}

          {/* Sleek horizontal beam instead of bouncing dots */}
          <div className="mt-[10px] h-[3px] w-[200px] overflow-hidden rounded-full bg-line">
            <div
              className={cn(
                "j2-loader-beam h-full w-[45%] rounded-full",
                isAdmin ? "bg-admin" : "bg-identity-accent"
              )}
            />
          </div>
        </div>

        {action && <div className="pt-1">{action}</div>}
      </div>
    </div>
  );
}

/**
 * In-screen Skeleton Loading layouts with clean hairline rows (no nested boxes).
 */
export function WorkspaceSkeleton({
  variant = "dashboard",
  rows = 5,
}: {
  variant?: "dashboard" | "table";
  rows?: number;
}) {
  if (variant === "table") {
    return (
      <div
        aria-busy="true"
        aria-label="Loading records"
        className="flex flex-col divide-y divide-line/70"
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="flex flex-wrap items-center justify-between gap-[12px] py-[13px]"
          >
            <div className="flex min-w-[180px] flex-1 flex-col gap-[6px]">
              <Skeleton className="h-[15px] w-[190px] rounded-[6px] bg-j2-neutral" />
              <Skeleton className="h-[11px] w-[96px] rounded-[6px] bg-j2-neutral" />
            </div>
            <Skeleton className="h-[14px] w-[120px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[24px] w-[72px] rounded-[99px] bg-j2-neutral" />
            <div className="flex items-center gap-[6px]">
              <Skeleton className="size-[30px] rounded-[8px] bg-j2-neutral" />
              <Skeleton className="size-[30px] rounded-[8px] bg-j2-neutral" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div aria-busy="true" className="flex flex-col gap-[16px]">
      {/* Unified Header Skeleton */}
      <div className="flex flex-col gap-[8px] border-b border-line pb-[16px]">
        <Skeleton className="h-[28px] w-[220px] rounded-[8px] bg-j2-neutral" />
        <Skeleton className="h-[14px] w-[320px] rounded-[6px] bg-j2-neutral" />
      </div>

      {/* Unified KPI Strip Skeleton */}
      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-[10px] rounded-[14px] border border-line/80 bg-surface p-[18px]"
          >
            <Skeleton className="h-[13px] w-[110px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[32px] w-[72px] rounded-[8px] bg-j2-neutral" />
          </div>
        ))}
      </div>

      {/* Chart + Side Column Skeleton */}
      <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-[1fr_284px]">
        <div className="flex flex-col justify-between gap-[16px] rounded-[14px] border border-line/80 bg-surface p-[18px]">
          <div className="flex flex-col gap-[6px]">
            <Skeleton className="h-[18px] w-[160px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[13px] w-[120px] rounded-[6px] bg-j2-neutral" />
          </div>
          <div className="flex h-[132px] items-end gap-[12px] pt-2">
            <Skeleton className="h-[36%] flex-1 rounded-[10px] bg-j2-neutral" />
            <Skeleton className="h-[52%] flex-1 rounded-[10px] bg-j2-neutral" />
            <Skeleton className="h-[44%] flex-1 rounded-[10px] bg-j2-neutral" />
            <Skeleton className="h-[68%] flex-1 rounded-[10px] bg-j2-neutral" />
            <Skeleton className="h-[56%] flex-1 rounded-[10px] bg-j2-neutral" />
            <Skeleton className="h-[92%] flex-1 rounded-[10px] bg-j2-neutral" />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-[12px] rounded-[14px] border border-line/80 bg-surface p-[18px]">
          <div className="flex flex-col gap-[8px]">
            <Skeleton className="h-[12px] w-[90px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[22px] w-[170px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[14px] w-[140px] rounded-[6px] bg-j2-neutral" />
          </div>
          <Skeleton className="h-[40px] w-[130px] rounded-[12px] bg-j2-neutral" />
        </div>
      </div>

      {/* Table Section Skeleton */}
      <div className="flex flex-col gap-[10px] rounded-[14px] border border-line/80 bg-surface p-[18px]">
        <div className="flex items-center justify-between">
          <Skeleton className="h-[18px] w-[150px] rounded-[6px] bg-j2-neutral" />
          <Skeleton className="h-[24px] w-[80px] rounded-[99px] bg-j2-neutral" />
        </div>
        <WorkspaceSkeleton variant="table" rows={rows} />
      </div>
    </div>
  );
}
