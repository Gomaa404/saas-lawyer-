"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { J2RiyalIcon } from "@/components/shared/Jam3takPrimitives";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ChevronDownIcon,
  GlobeIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from "lucide-react";

export type PublicNavKey =
  | "home"
  | "solutions"
  | "pricing"
  | "guide"
  | "support"
  | "privacy"
  | "terms";

export function PublicSiteShell({
  activeNav,
  onPricingClick,
  children,
}: {
  activeNav?: PublicNavKey;
  onPricingClick?: () => void;
  children: React.ReactNode;
}) {
  const { state, toggleLocale } = useAppStore();
  const { resolvedTheme, setTheme } = useTheme();
  const isAr = state.locale === "ar";
  const isDark = resolvedTheme === "dark";

  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setMobileNavOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  const megaMenuColumns = [
    {
      titleAr: "الإدارة والتشغيل",
      titleEn: "Management",
      items: [
        {
          href: "/admin",
          ar: "لوحة الإدارة العليا",
          en: "Platform console",
          descAr: "إدارة المكاتب والباقات والاشتراكات",
          descEn: "Manage firms, tiers, and oversight",
        },
        {
          href: "/firm/analytics",
          ar: "الإحصائيات والتقارير",
          en: "Analytics & reports",
          descAr: "مؤشرات الأداء والرسوم البيانية",
          descEn: "Performance charts and KPI trends",
        },
        {
          href: "/firm/permissions",
          ar: "طاقم العمل والصلاحيات",
          en: "Team & permissions",
          descAr: "تنظيم الصلاحيات والأدوار بدقة",
          descEn: "Organize roles and permissions",
        },
      ],
    },
    {
      titleAr: "منصة المحامي",
      titleEn: "Lawyer Workspace",
      items: [
        {
          href: "/lawyer",
          ar: "صفحة المحامي",
          en: "Lawyer portal",
          descAr: "مساحة متابعة القضايا والجلسات المسندة",
          descEn: "Dedicated space for attorney work",
        },
        {
          href: "/firm/matters",
          ar: "إدارة القضايا",
          en: "Matters register",
          descAr: "تنظيم ملفات القضايا وحالاتها",
          descEn: "Track case files end to end",
        },
        {
          href: "/firm/hearings",
          ar: "الجلسات والمواعيد",
          en: "Hearings & schedule",
          descAr: "متابعة مواعيد المحاكم والتقويم",
          descEn: "Track upcoming court dates",
        },
      ],
    },
    {
      titleAr: "العملاء والمستندات",
      titleEn: "Clients & Files",
      items: [
        {
          href: "/firm/lawyers",
          ar: "المحامون والموكلون",
          en: "Lawyers & clients",
          descAr: "دليل المحامين وسجل الموكلين",
          descEn: "Manage legal staff and clients",
        },
        {
          href: "/firm/documents",
          ar: "إدارة المستندات",
          en: "Document library",
          descAr: "مذكرات وعقود وملفات المكتب",
          descEn: "Organize briefs and contracts",
        },
        {
          href: "/firm/billing",
          ar: "الاشتراكات والفواتير",
          en: "Billing & invoices",
          descAr: "إدارة الباقات والمدفوعات",
          descEn: "Plans, upgrades, and invoices",
        },
      ],
    },
    {
      titleAr: "الدليل والدعم",
      titleEn: "Guide & Support",
      items: [
        {
          href: "/guide",
          ar: "دليل الاستخدام والنظام",
          en: "User & system guide",
          descAr: "شرح خطوات التشغيل والمسارات الكاملة",
          descEn: "Complete onboarding and flow guide",
        },
        {
          href: "/support",
          ar: "الدعم الفني وخدمة العملاء",
          en: "Support & customer care",
          descAr: "رفع التذاكر والتواصل المباشر",
          descEn: "Submit tickets and reach our team",
        },
        {
          href: "/privacy",
          ar: "الخصوصية والشروط",
          en: "Privacy & terms",
          descAr: "سياسة الخصوصية وأحكام الاستخدام",
          descEn: "Data protection and service terms",
        },
      ],
    },
  ];

  const closeMenus = () => {
    setSolutionsOpen(false);
    setMobileNavOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-marketing-cream text-ink dark:bg-canvas dark:text-ink">
      {/* Sticky Dark Top Header — Non-shifting relative positioning for overlay dropdown */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#141316]"
      >
        <div className="mx-auto flex h-[84px] w-full max-w-[1440px] items-center justify-between gap-[16px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
          {/* Brand Logo: قضايانا */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex h-[46px] shrink-0 items-center gap-[10px]"
          >
            <div className="flex items-center justify-center rounded-[8px] bg-[#ff8a52] p-[6px] shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/figma-landing/folder.svg"
                alt=""
                width={20}
                height={20}
              />
            </div>
            <span className="whitespace-nowrap text-[23px] font-bold leading-[32px] text-[#fff9f4]">
              {isAr ? "قضايانا" : "Qadayana"}
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden items-center gap-[22px] lg:flex">
            <Link
              href="/"
              onClick={closeMenus}
              className={cn(
                "text-[13px] leading-[1.65] transition-colors hover:text-[#ff9e70]",
                activeNav === "home"
                  ? "font-bold text-[#ff9e70]"
                  : "font-normal text-[#fff9f4]"
              )}
            >
              {isAr ? "الرئيسية" : "Home"}
            </Link>

            <button
              type="button"
              data-testid="solutions-menu-trigger"
              aria-expanded={solutionsOpen}
              onClick={() => setSolutionsOpen((prev) => !prev)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-[4px] text-[13px] leading-[1.65] transition-colors hover:text-[#ff9e70]",
                solutionsOpen || activeNav === "solutions"
                  ? "font-bold text-[#ff9e70]"
                  : "font-normal text-[#fff9f4]"
              )}
            >
              <span>{isAr ? "الحلول" : "Solutions"}</span>
              <ChevronDownIcon
                className={cn(
                  "size-3.5 transition-transform duration-150",
                  solutionsOpen && "rotate-180 text-[#ff9e70]"
                )}
              />
            </button>

            {onPricingClick ? (
              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  onPricingClick();
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-[4px] text-[13px] leading-[1.65] transition-colors hover:text-[#ff9e70]",
                  activeNav === "pricing"
                    ? "font-bold text-[#ff9e70]"
                    : "font-normal text-[#fff9f4]"
                )}
              >
                <span>{isAr ? "الباقات" : "Pricing"}</span>
                <J2RiyalIcon className="size-[12px] text-[#ff9e70]" />
              </button>
            ) : (
              <Link
                href="/pricing"
                onClick={closeMenus}
                className={cn(
                  "inline-flex items-center gap-[4px] text-[13px] leading-[1.65] transition-colors hover:text-[#ff9e70]",
                  activeNav === "pricing"
                    ? "font-bold text-[#ff9e70]"
                    : "font-normal text-[#fff9f4]"
                )}
              >
                <span>{isAr ? "الباقات" : "Pricing"}</span>
                <J2RiyalIcon className="size-[12px] text-[#ff9e70]" />
              </Link>
            )}

            <Link
              href="/guide"
              onClick={closeMenus}
              className={cn(
                "text-[13px] leading-[1.65] transition-colors hover:text-[#ff9e70]",
                activeNav === "guide"
                  ? "font-bold text-[#ff9e70]"
                  : "font-normal text-[#fff9f4]"
              )}
            >
              {isAr ? "الدليل" : "Guide"}
            </Link>

            <Link
              href="/firm/analytics"
              onClick={closeMenus}
              className="text-[13px] font-normal leading-[1.65] text-[#fff9f4] transition-colors hover:text-[#ff9e70]"
            >
              {isAr ? "الإحصائيات" : "Analytics"}
            </Link>

            <Link
              href="/support"
              onClick={closeMenus}
              className={cn(
                "text-[13px] leading-[1.65] transition-colors hover:text-[#ff9e70]",
                activeNav === "support"
                  ? "font-bold text-[#ff9e70]"
                  : "font-normal text-[#fff9f4]"
              )}
            >
              {isAr ? "الدعم الفني" : "Support"}
            </Link>
          </nav>

          {/* Actions: Theme + Language + Lawyer View + Sign In + CTA */}
          <div className="flex items-center gap-[12px]">
            <div className="hidden items-center gap-[4px] sm:flex">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <button
                      type="button"
                      aria-label={
                        isDark
                          ? isAr
                            ? "المظهر الفاتح"
                            : "Light theme"
                          : isAr
                          ? "المظهر الداكن"
                          : "Dark theme"
                      }
                      onClick={() => setTheme(isDark ? "light" : "dark")}
                      className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] text-[#c9bfba] transition-colors hover:bg-white/10 hover:text-white"
                    />
                  }
                >
                  {isDark ? (
                    <SunIcon className="size-[16px]" />
                  ) : (
                    <MoonIcon className="size-[16px]" />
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

              <Tooltip>
                <TooltipTrigger
                  render={
                    <button
                      type="button"
                      data-testid="landing-locale-toggle"
                      aria-label={
                        isAr ? "Switch to English" : "التبديل إلى العربية"
                      }
                      onClick={toggleLocale}
                      className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] text-[#c9bfba] transition-colors hover:bg-white/10 hover:text-white"
                    />
                  }
                >
                  <GlobeIcon className="size-[16px]" />
                </TooltipTrigger>
                <TooltipContent>
                  {isAr ? "Switch to English" : "التبديل إلى العربية"}
                </TooltipContent>
              </Tooltip>
            </div>

            <Link
              href="/admin"
              onClick={closeMenus}
              className="hidden whitespace-nowrap text-[12px] font-normal leading-[1.65] text-[#c9bfba] transition-colors hover:text-[#ff9e70] xl:inline-block"
            >
              {isAr ? "الإدارة" : "Admin"}
            </Link>

            <Link
              href="/lawyer"
              onClick={closeMenus}
              className="hidden whitespace-nowrap text-[12px] font-normal leading-[1.65] text-[#fff9f4] transition-colors hover:text-[#ff9e70] md:inline-block"
            >
              {isAr ? "صفحة المحامي" : "Lawyer view"}
            </Link>

            <Link
              href="/sign-in"
              onClick={closeMenus}
              className="hidden whitespace-nowrap text-[13px] font-normal leading-[1.65] text-[#fff9f4] transition-colors hover:text-[#ff9e70] sm:inline-block"
            >
              {isAr ? "تسجيل الدخول" : "Sign in"}
            </Link>

            <Link
              href="/setup/account"
              onClick={closeMenus}
              className="flex h-[44px] items-center justify-center rounded-[6px] bg-[#ff8a52] px-[22px] text-[14px] font-bold leading-[1.65] text-[#141316] transition-colors hover:bg-[#ff9e70] max-sm:h-[38px] max-sm:px-[14px] max-sm:text-[13px]"
            >
              {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
            </Link>

            <button
              type="button"
              aria-label={isAr ? "القائمة" : "Menu"}
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="flex size-[38px] cursor-pointer items-center justify-center rounded-[8px] border border-white/15 text-white lg:hidden"
            >
              {mobileNavOpen ? (
                <XIcon className="size-5" />
              ) : (
                <MenuIcon className="size-5" />
              )}
            </button>
          </div>
        </div>

        {/* Floating Overlay Solutions Mega Menu (Zero Layout Shift) */}
        {solutionsOpen && (
          <div
            data-testid="solutions-mega-dropdown"
            className="animate-in fade-in-0 slide-in-from-top-1 absolute inset-x-0 top-full z-50 border-y border-[#e7e0d8] bg-white text-[#161b26] shadow-2xl duration-150 dark:border-line dark:bg-surface dark:text-ink"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-[32px] px-[80px] pb-[32px] pt-[28px] lg:grid-cols-4 max-xl:px-[32px]">
              {megaMenuColumns.map((col) => (
                <div key={col.titleAr} className="flex flex-col gap-[14px]">
                  <p className="text-[12px] font-bold uppercase tracking-wide text-[#b44318]">
                    {isAr ? col.titleAr : col.titleEn}
                  </p>
                  <div className="flex flex-col gap-[12px]">
                    {col.items.map((item) => (
                      <Link
                        key={item.href + item.ar}
                        href={item.href}
                        onClick={closeMenus}
                        className="group flex flex-col gap-[2px] rounded-[10px] p-[8px] transition-colors hover:bg-[#fff0e6]/70 dark:hover:bg-raised"
                      >
                        <span className="text-[14px] font-bold text-[#161b26] transition-colors group-hover:text-[#b44318] dark:text-ink">
                          {isAr ? item.ar : item.en}
                        </span>
                        <span className="text-[12px] font-normal text-[#655d58] dark:text-j2-muted">
                          {isAr ? item.descAr : item.descEn}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Overlay Drawer (Zero Layout Shift) */}
        {mobileNavOpen && (
          <div className="animate-in fade-in-0 slide-in-from-top-1 absolute inset-x-0 top-full z-50 flex flex-col gap-[10px] border-t border-white/10 bg-[#141316] px-[20px] py-[18px] shadow-2xl duration-150 lg:hidden">
            <Link
              href="/pricing"
              onClick={closeMenus}
              className="inline-flex items-center gap-[6px] py-[6px] text-[14px] font-bold text-[#fff9f4]"
            >
              <span>{isAr ? "الباقات والأسعار" : "Plans & pricing"}</span>
              <J2RiyalIcon className="size-[13px] text-[#ff9e70]" />
            </Link>
            <Link
              href="/guide"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#fff9f4]"
            >
              {isAr ? "الدليل" : "Guide"}
            </Link>
            <Link
              href="/firm/analytics"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#fff9f4]"
            >
              {isAr ? "الإحصائيات" : "Analytics"}
            </Link>
            <Link
              href="/support"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#fff9f4]"
            >
              {isAr ? "الدعم الفني وخدمة العملاء" : "Support & customer care"}
            </Link>
            <Link
              href="/admin"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#fff9f4]"
            >
              {isAr ? "لوحة الإدارة" : "Admin console"}
            </Link>
            <div className="flex flex-wrap items-center gap-[12px] border-t border-white/10 pt-[10px]">
              <Link
                href="/sign-in"
                onClick={closeMenus}
                className="text-[13px] font-bold text-[#ff9e70]"
              >
                {isAr ? "تسجيل الدخول" : "Sign in"}
              </Link>
              <Link
                href="/lawyer"
                onClick={closeMenus}
                className="text-[13px] text-[#c9bfba]"
              >
                {isAr ? "صفحة المحامي" : "Lawyer view"}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex flex-1 flex-col">{children}</main>

      {/* Full Connected 5-Column Footer */}
      <footer className="mt-auto w-full border-t border-[#e7e0d8] bg-[#f8f6f2] dark:border-line dark:bg-surface">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[36px] px-[80px] pb-[28px] pt-[48px] max-xl:px-[32px] max-sm:px-[16px]">
          <div className="flex flex-wrap items-center justify-between gap-[24px]">
            <div className="flex flex-col items-start gap-[4px]">
              <div className="flex items-center gap-[9px]">
                <div className="flex items-center justify-center rounded-[8px] bg-[#ff8a52] p-[6px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/figma-landing/folder.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </div>
                <span className="text-[23px] font-bold leading-[32px] text-[#161b26] dark:text-ink">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
              </div>
              <p className="text-[13px] text-[#b44318]">
                {isAr
                  ? "منصة إدارة مكاتب المحاماة"
                  : "Law Firm Management Platform"}
              </p>
            </div>

            <div className="flex flex-col gap-[4px]">
              <p className="text-[16px] font-bold text-[#b44318]">
                {isAr ? "منصة قضايانا السحابية" : "Qadayana Cloud Platform"}
              </p>
              <p className="text-[14px] text-[#655d58] dark:text-j2-muted">
                {isAr
                  ? "إدارة مكتبك القانوني من مكان واحد"
                  : "Manage your entire legal firm from one hub"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[24px] sm:grid-cols-3 lg:grid-cols-5">
            {[
              {
                titleAr: "عن قضايانا",
                titleEn: "About Qadayana",
                links: [
                  { href: "/admin", ar: "لوحة الإدارة العليا", en: "Platform admin" },
                  { href: "/firm", ar: "مساحة المكتب", en: "Firm workspace" },
                  { href: "/guide", ar: "الدليل والتشغيل", en: "System guide" },
                  { href: "/pricing", ar: "الباقات والأسعار", en: "Plans & pricing" },
                ],
              },
              {
                titleAr: "منصة المحامي",
                titleEn: "Lawyer Platform",
                links: [
                  { href: "/lawyer", ar: "صفحة المحامي", en: "Lawyer view" },
                  { href: "/firm/matters", ar: "القضايا", en: "Matters" },
                  { href: "/firm/hearings", ar: "الجلسات والمواعيد", en: "Hearings" },
                  { href: "/firm/documents", ar: "المستندات", en: "Documents" },
                ],
              },
              {
                titleAr: "أدوات المكتب",
                titleEn: "Firm Tools",
                links: [
                  { href: "/firm/lawyers", ar: "المحامون", en: "Lawyers" },
                  { href: "/firm/clients", ar: "الموكلون", en: "Clients" },
                  { href: "/firm/analytics", ar: "الإحصائيات والتقارير", en: "Analytics" },
                  { href: "/firm/billing", ar: "الفواتير والاشتراك", en: "Billing" },
                ],
              },
              {
                titleAr: "الإدارة",
                titleEn: "Administration",
                links: [
                  { href: "/firm/staff", ar: "طاقم العمل", en: "Staff" },
                  { href: "/firm/permissions", ar: "الأدوار والصلاحيات", en: "Roles & permissions" },
                  { href: "/admin/firms", ar: "مكاتب المحاماة", en: "Law firms" },
                  { href: "/hub", ar: "دليل الشاشات", en: "All screens hub" },
                ],
              },
              {
                titleAr: "خدمة العملاء والقانونية",
                titleEn: "Care & Legal",
                links: [
                  { href: "/support", ar: "الدعم الفني", en: "Technical support" },
                  { href: "/support#ticket-form", ar: "خدمة العملاء والتذاكر", en: "Customer care tickets" },
                  { href: "/privacy", ar: "سياسة الخصوصية", en: "Privacy policy" },
                  { href: "/terms", ar: "الشروط والأحكام", en: "Terms & conditions" },
                ],
              },
            ].map((col) => (
              <div key={col.titleAr} className="flex flex-col gap-[12px]">
                <h4 className="text-[15px] font-bold text-[#161b26] dark:text-ink">
                  {isAr ? col.titleAr : col.titleEn}
                </h4>
                <div className="flex flex-col gap-[10px]">
                  {col.links.map((lnk) => (
                    <Link
                      key={lnk.href + lnk.ar}
                      href={lnk.href}
                      className="text-[13px] text-[#655d58] transition-colors hover:text-[#b44318] dark:text-j2-muted"
                    >
                      {isAr ? lnk.ar : lnk.en}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-[#e7e0d8] dark:bg-line" />

          <div className="flex flex-wrap items-center justify-between gap-[16px] text-[12px] text-[#655d58] dark:text-j2-muted">
            <p className="font-latin">
              {isAr
                ? "© 2026 قضايانا. جميع الحقوق محفوظة."
                : "© 2026 Qadayana. All rights reserved."}
            </p>
            <div className="flex items-center gap-[16px]">
              <Link href="/privacy" className="hover:text-[#b44318] hover:underline">
                {isAr ? "سياسة الخصوصية" : "Privacy policy"}
              </Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-[#b44318] hover:underline">
                {isAr ? "الشروط والأحكام" : "Terms & conditions"}
              </Link>
              <span>·</span>
              <Link href="/support" className="hover:text-[#b44318] hover:underline">
                {isAr ? "خدمة العملاء" : "Customer care"}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
