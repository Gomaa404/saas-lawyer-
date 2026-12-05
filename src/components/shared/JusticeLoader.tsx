"use client";

import React from "react";
import { cn } from "cn";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Animated Legal Scale of Justice Loader — used for sign-in, sign-out (logout),
 * workspace entry/exit transitions, and role switching.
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
          ? "fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas/85 px-[24px] py-[24px] backdrop-blur-md"
          : "flex min-h-[320px] flex-col items-center justify-center px-[24px] py-[24px]",
        className
      )}
    >
      <div className="flex w-full max-w-[400px] flex-col items-center gap-[18px] rounded-[24px] border border-line bg-surface p-[32px] text-center shadow-xl">
        {/* Animated Scales of Justice Emblem */}
        <div className="relative flex size-[116px] items-center justify-center">
          {/* Outer subtle spinning halo arc */}
          <div
            className={cn(
              "absolute inset-0 animate-spin rounded-full border-2 border-transparent",
              isAdmin
                ? "border-t-admin border-r-admin/40"
                : "border-t-identity-accent border-r-identity-accent/40"
            )}
            style={{ animationDuration: "2.4s" }}
          />
          <div
            className={cn(
              "flex size-[96px] items-center justify-center rounded-full",
              isAdmin ? "bg-admin-soft/65" : "bg-identity-tint/70"
            )}
          >
            <svg
              viewBox="0 0 120 120"
              width="74"
              height="74"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className={cn(isAdmin ? "text-admin" : "text-identity-accent")}
            >
              {/* Pedestal & Central Pillar */}
              <path
                d="M42 98H78M50 92H70M60 22V92"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Top crown */}
              <circle cx="60" cy="20" r="4.5" fill="currentColor" />

              {/* Tilting Beam */}
              <g className="j2-scale-beam">
                <path
                  d="M22 32H98"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="32" r="5" fill="currentColor" />
              </g>

              {/* Left Hanging Pan */}
              <g className="j2-scale-pan-left">
                <path
                  d="M25 34L15 62H35L25 34Z"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 62C12 69.5 18 74 25 74C32 74 38 69.5 38 62H12Z"
                  fill="currentColor"
                  fillOpacity="0.22"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </g>

              {/* Right Hanging Pan */}
              <g className="j2-scale-pan-right">
                <path
                  d="M95 34L85 62H105L95 34Z"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M82 62C82 69.5 88 74 95 74C102 74 108 69.5 108 62H82Z"
                  fill="currentColor"
                  fillOpacity="0.22"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Title + Subtext + Bouncing Dots */}
        <div className="flex flex-col items-center gap-[6px]">
          <h2 className="text-[22px] font-bold leading-[30px] text-ink">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[14px] leading-[20px] text-j2-muted">
              {subtitle}
            </p>
          )}
          <div className="mt-[6px] flex items-center gap-[6px]">
            <span
              className={cn(
                "size-[7px] animate-bounce rounded-full",
                isAdmin ? "bg-admin" : "bg-identity-accent"
              )}
              style={{ animationDelay: "0ms" }}
            />
            <span
              className={cn(
                "size-[7px] animate-bounce rounded-full",
                isAdmin ? "bg-admin" : "bg-identity-accent"
              )}
              style={{ animationDelay: "150ms" }}
            />
            <span
              className={cn(
                "size-[7px] animate-bounce rounded-full",
                isAdmin ? "bg-admin" : "bg-identity-accent"
              )}
              style={{ animationDelay: "300ms" }}
            />
          </div>
        </div>

        {action && <div className="pt-1">{action}</div>}
      </div>
    </div>
  );
}

/**
 * In-screen Skeleton Loading layouts matching Jam3tak cards & tables.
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
        className="flex flex-col gap-[10px] py-[4px]"
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="flex flex-wrap items-center justify-between gap-[12px] rounded-[12px] border border-line/60 bg-raised/70 px-[14px] py-[12px]"
          >
            <div className="flex min-w-[180px] flex-1 flex-col gap-[6px]">
              <Skeleton className="h-[16px] w-[190px] rounded-[6px] bg-j2-neutral" />
              <Skeleton className="h-[12px] w-[96px] rounded-[6px] bg-j2-neutral" />
            </div>
            <Skeleton className="h-[14px] w-[120px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[14px] w-[100px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[26px] w-[76px] rounded-[99px] bg-j2-neutral" />
            <div className="flex items-center gap-[6px]">
              <Skeleton className="size-[34px] rounded-[10px] bg-j2-neutral" />
              <Skeleton className="size-[34px] rounded-[10px] bg-j2-neutral" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div aria-busy="true" className="flex flex-col gap-[14px]">
      {/* Hero / Header Skeleton */}
      <Skeleton className="h-[118px] w-full rounded-[20px] bg-j2-neutral" />

      {/* 3 KPIs Skeleton */}
      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[18px]"
          >
            <Skeleton className="h-[14px] w-[110px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[34px] w-[72px] rounded-[8px] bg-j2-neutral" />
          </div>
        ))}
      </div>

      {/* Chart + Focus Card Skeleton */}
      <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-[1fr_284px]">
        <div className="flex flex-col justify-between gap-[16px] rounded-[16px] border border-line bg-surface p-[18px]">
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
        <div className="flex flex-col justify-between gap-[12px] rounded-[16px] border border-line bg-raised p-[18px]">
          <div className="flex flex-col gap-[8px]">
            <Skeleton className="h-[12px] w-[90px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[22px] w-[170px] rounded-[6px] bg-j2-neutral" />
            <Skeleton className="h-[14px] w-[140px] rounded-[6px] bg-j2-neutral" />
          </div>
          <Skeleton className="h-[40px] w-[130px] rounded-[12px] bg-j2-neutral" />
        </div>
      </div>

      {/* Table Section Skeleton */}
      <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[18px]">
        <div className="flex items-center justify-between">
          <Skeleton className="h-[20px] w-[150px] rounded-[6px] bg-j2-neutral" />
          <Skeleton className="h-[26px] w-[80px] rounded-[99px] bg-j2-neutral" />
        </div>
        <WorkspaceSkeleton variant="table" rows={rows} />
      </div>
    </div>
  );
}
