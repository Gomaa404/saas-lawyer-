"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useAppStore } from "@/lib/store";
import { J2BrandMark, J2Button } from "@/components/shared/Jam3takPrimitives";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GlobeIcon, MoonIcon, SunIcon } from "lucide-react";

/**
 * Shared header & shell for Sign-in, Onboarding, Pricing, Product Tour, and Standalone Access Flows.
 * Strictly preserves Qadayana's unified Legal Emerald identity (never reads firm custom branding).
 */
export function JourneyShell({
  brandLabel,
  showThemeToggle = false,
  backHref = "/",
  backLabelAr = "الموقع الرئيسي",
  backLabelEn = "Main site",
  extraHeaderActions,
  children,
}: {
  brandLabel?: string;
  showThemeToggle?: boolean;
  backHref?: string;
  backLabelAr?: string;
  backLabelEn?: string;
  extraHeaderActions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { state, toggleLocale } = useAppStore();
  const { resolvedTheme, setTheme } = useTheme();
  const isAr = state.locale === "ar";
  const isDark = resolvedTheme === "dark";

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <header className="flex w-full flex-wrap items-center justify-between gap-[12px] border-b border-line bg-surface px-[28px] py-[10px] max-sm:px-[16px]">
        <Link href="/" className="flex items-center gap-[9px]">
          <J2BrandMark tone="admin" size="sm" />
          <span className="text-[19px] font-bold leading-[27px] text-ink">
            {brandLabel ?? (isAr ? "قضايانا" : "Qadayana")}
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-[8px]">
          {extraHeaderActions}

          {showThemeToggle && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    aria-label={
                      isDark
                        ? isAr
                          ? "التبديل للمظهر الفاتح"
                          : "Switch to light theme"
                        : isAr
                        ? "التبديل للمظهر الداكن"
                        : "Switch to dark theme"
                    }
                    onClick={() => setTheme(isDark ? "light" : "dark")}
                    className="flex size-[34px] cursor-pointer items-center justify-center rounded-[10px] text-j2-muted transition-colors hover:bg-raised hover:text-ink"
                  />
                }
              >
                {isDark ? (
                  <SunIcon className="size-[18px]" />
                ) : (
                  <MoonIcon className="size-[18px]" />
                )}
              </TooltipTrigger>
              <TooltipContent>
                {isDark
                  ? isAr
                    ? "المظهر الفاتح"
                    : "Light theme"
                  : isAr
                  ? "المظهر الداكن"
                  : "Dark theme"}
              </TooltipContent>
            </Tooltip>
          )}

          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  aria-label={
                    isAr
                      ? "Switch language to English"
                      : "تغيير اللغة إلى العربية"
                  }
                  onClick={toggleLocale}
                  className="flex size-[34px] cursor-pointer items-center justify-center rounded-[10px] text-j2-muted transition-colors hover:bg-raised hover:text-ink"
                />
              }
            >
              <GlobeIcon className="size-[18px]" />
            </TooltipTrigger>
            <TooltipContent>
              {isAr ? "Switch to English" : "التبديل إلى العربية"}
            </TooltipContent>
          </Tooltip>

          <Link href={backHref}>
            <J2Button type="button">
              {isAr ? backLabelAr : backLabelEn}
            </J2Button>
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
