"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { FloatingSideActions } from "@/components/marketing/FloatingSideActions";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  BarChart3Icon,
  BriefcaseIcon,
  CalendarClockIcon,
  ChevronDownIcon,
  CreditCardIcon,
  FileTextIcon,
  GlobeIcon,
  MenuIcon,
  MoonIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SunIcon,
  UsersIcon,
  XIcon,
} from "lucide-react";

export type PublicNavKey =
  | "home"
  | "solutions"
  | "pricing"
  | "guide"
  | "help"
  | "complaints"
  | "support"
  | "privacy"
  | "terms";

interface SolutionLinkItem {
  sectionId: string;
  href?: string;
  ar: string;
  en: string;
  descAr: string;
  descEn: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SOLUTION_DROPDOWN_ITEMS: SolutionLinkItem[] = [
  {
    sectionId: "solution-cases",
    ar: "إدارة القضايا",
    en: "Matters Management",
    descAr: "تنظيم ملفات القضايا وحالاتها وتحديثاتها",
    descEn: "Track case files, statuses, and updates",
    icon: BriefcaseIcon,
  },
  {
    sectionId: "solution-hearings",
    ar: "الجلسات والمواعيد",
    en: "Hearings & Schedule",
    descAr: "متابعة مواعيد المحاكم وجدول اليوم",
    descEn: "Unify upcoming court sessions and agendas",
    icon: CalendarClockIcon,
  },
  {
    sectionId: "solution-docs",
    ar: "إدارة المستندات",
    en: "Document Archive",
    descAr: "حفظ العقود والمذكرات وملفات المكتب",
    descEn: "Organize briefs, contracts, and case files",
    icon: FileTextIcon,
  },
  {
    sectionId: "solution-lawyers",
    ar: "المحامون والموكلون",
    en: "Lawyers & Clients",
    descAr: "دليل فريق المحاماة وسجل الموكلين",
    descEn: "Manage attorneys and client directories",
    icon: UsersIcon,
  },
  {
    sectionId: "solution-billing",
    ar: "الفواتير والحسابات",
    en: "Billing & Accounts",
    descAr: "متابعة الفواتير والاشتراكات والرصيد",
    descEn: "Track invoices, plans, and balances",
    icon: CreditCardIcon,
  },
  {
    sectionId: "solution-governance",
    ar: "بوابة المحامي والصلاحيات",
    en: "Lawyer Portal & Roles",
    descAr: "مساحة مستقلة للمحامي وإدارة أدوار الفريق",
    descEn: "Dedicated lawyer space & team permissions",
    icon: ShieldCheckIcon,
  },
  {
    sectionId: "about",
    ar: "التقارير والإحصائيات",
    en: "Analytics & Reports",
    descAr: "مؤشرات الأداء والرسوم البيانية للمكتب",
    descEn: "Live KPIs, ratios, and performance charts",
    icon: BarChart3Icon,
  },
  {
    sectionId: "plans",
    href: "/pricing",
    ar: "الباقات والأسعار",
    en: "Plans & Pricing",
    descAr: "مقارنة خطط الاشتراك والمميزات",
    descEn: "Compare subscription plans and features",
    icon: SparklesIcon,
  },
];

const emptySubscribe = () => () => {};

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
  const pathname = usePathname();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isAr = state.locale === "ar";
  const isDark = isMounted && resolvedTheme === "dark";

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [menuValue, setMenuValue] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuValue(null);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenus = () => {
    setMenuValue(null);
    setMobileNavOpen(false);
  };

  const handleSolutionNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    closeMenus();
    if (pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-marketing-cream text-ink dark:bg-canvas dark:text-ink">
      {/* Floating Legal Emerald Header with Bottom-Left & Bottom-Right Border Radius */}
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-40 w-full rounded-bl-[24px] rounded-br-[24px] border-x border-b border-white/12 bg-[#0b2925]/95 shadow-[0_12px_32px_-8px_rgba(5,24,20,0.45)] backdrop-blur-md"
      >
        <div className="mx-auto flex h-[84px] w-full max-w-[1440px] items-center justify-between gap-[16px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
          {/* Brand Logo: قضايانا */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex h-[46px] shrink-0 items-center gap-[10px]"
          >
            <div className="flex items-center justify-center rounded-[8px] bg-[#72dec8] p-[6px] shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/figma-landing/folder.svg"
                alt=""
                width={20}
                height={20}
              />
            </div>
            <span className="whitespace-nowrap text-[23px] font-bold leading-[32px] text-[#f4faf8]">
              {isAr ? "قضايانا" : "Qadayana"}
            </span>
          </Link>

          {/* Center Navigation Links + React NavigationMenu Dropdown for Solutions */}
          <nav className="hidden items-center gap-[18px] lg:flex">
            <Link
              href="/"
              onClick={closeMenus}
              className={cn(
                "rounded-[8px] px-2.5 py-1.5 text-[13px] leading-[1.65] transition-colors hover:text-[#72dec8]",
                activeNav === "home"
                  ? "font-bold text-[#72dec8]"
                  : "font-normal text-[#f4faf8]"
              )}
            >
              {isAr ? "الرئيسية" : "Home"}
            </Link>

            <NavigationMenu
              value={menuValue}
              onValueChange={setMenuValue}
              delay={60}
              closeDelay={120}
            >
              <NavigationMenuList>
                <NavigationMenuItem value="solutions">
                  <NavigationMenuTrigger
                    data-testid="solutions-menu-trigger"
                    className={cn(
                      "rounded-[8px] px-2.5 py-1.5 text-[13px] leading-[1.65] transition-colors hover:bg-white/5 hover:text-[#72dec8]",
                      menuValue === "solutions" || activeNav === "solutions"
                        ? "bg-white/10 font-bold text-[#72dec8]"
                        : "font-normal text-[#f4faf8]"
                    )}
                  >
                    <span>{isAr ? "الحلول" : "Solutions"}</span>
                  </NavigationMenuTrigger>

                  <NavigationMenuContent
                    data-testid="solutions-mega-dropdown"
                    className="w-[760px] max-w-[calc(100vw-40px)] p-4 sm:p-5"
                  >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-[240px_1fr]">
                      {/* Featured Solutions Highlight Column */}
                      <div className="flex flex-col justify-between gap-4 rounded-[14px] bg-gradient-to-b from-[#0b2925] to-[#0f3d37] p-4 text-white">
                        <div className="flex flex-col gap-2">
                          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#72dec8]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#72dec8]">
                            <SparklesIcon className="size-3" />
                            {isAr ? "منظومة متكاملة" : "Complete Suite"}
                          </span>
                          <p className="text-[16px] font-bold leading-[1.45] text-white">
                            {isAr
                              ? "حلول قضايانا لإدارة مكتب المحاماة"
                              : "Qadayana Law Firm Solutions"}
                          </p>
                          <p className="text-[12px] leading-[1.6] text-[#cbe5df]">
                            {isAr
                              ? "تعرّف على كل وحدة داخل المنصة وكيف تترابط ملفاتك وجلساتك في شاشة واحدة."
                              : "Explore every module on this page and see how matters, hearings, and files work together."}
                          </p>
                        </div>

                        <NavigationMenuLink
                          closeOnClick
                          render={
                            <Link
                              href="/#solutions"
                              onClick={(e) =>
                                handleSolutionNavigate(e, "solutions")
                              }
                            />
                          }
                          className="inline-flex items-center justify-between gap-2 rounded-[10px] bg-[#72dec8] px-3 py-2 text-[12px] font-bold text-[#0b2925] transition-colors hover:bg-[#8be7d4]"
                        >
                          <span>
                            {isAr ? "استعرض جميع الحلول" : "View all solutions"}
                          </span>
                          {isAr ? (
                            <ArrowLeftIcon className="size-3.5" />
                          ) : (
                            <ArrowRightIcon className="size-3.5" />
                          )}
                        </NavigationMenuLink>
                      </div>

                      {/* 2-Column Solution Cards (Scrolls directly to #solution-* sections) */}
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {SOLUTION_DROPDOWN_ITEMS.map((item) => {
                          const IconComp = item.icon;
                          return (
                            <NavigationMenuLink
                              key={item.sectionId}
                              closeOnClick
                              render={
                                <Link
                                  href={item.href ?? `/#${item.sectionId}`}
                                  onClick={(e) => {
                                    if (item.href) {
                                      closeMenus();
                                    } else {
                                      handleSolutionNavigate(e, item.sectionId);
                                    }
                                  }}
                                />
                              }
                              className="group flex items-start gap-3 rounded-[12px] p-2.5 transition-colors hover:bg-firm-soft/70 dark:hover:bg-raised"
                            >
                              <span className="mt-0.5 flex size-[34px] shrink-0 items-center justify-center rounded-[9px] bg-firm-soft text-firm transition-colors group-hover:bg-firm group-hover:text-on-firm">
                                <IconComp className="size-4" />
                              </span>
                              <div className="flex min-w-0 flex-col gap-0.5">
                                <span className="text-[13px] font-bold text-ink transition-colors group-hover:text-firm">
                                  {isAr ? item.ar : item.en}
                                </span>
                                <span className="text-[11px] leading-[1.45] text-j2-muted">
                                  {isAr ? item.descAr : item.descEn}
                                </span>
                              </div>
                            </NavigationMenuLink>
                          );
                        })}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {onPricingClick ? (
              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  onPricingClick();
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-[4px] rounded-[8px] px-2.5 py-1.5 text-[13px] leading-[1.65] transition-colors hover:text-[#72dec8]",
                  activeNav === "pricing"
                    ? "font-bold text-[#72dec8]"
                    : "font-normal text-[#f4faf8]"
                )}
              >
                <span>{isAr ? "الباقات" : "Pricing"}</span>
              </button>
            ) : (
              <Link
                href="/pricing"
                onClick={closeMenus}
                className={cn(
                  "inline-flex items-center gap-[4px] rounded-[8px] px-2.5 py-1.5 text-[13px] leading-[1.65] transition-colors hover:text-[#72dec8]",
                  activeNav === "pricing"
                    ? "font-bold text-[#72dec8]"
                    : "font-normal text-[#f4faf8]"
                )}
              >
                <span>{isAr ? "الباقات" : "Pricing"}</span>
              </Link>
            )}

            <Link
              href="/guide"
              onClick={closeMenus}
              className={cn(
                "rounded-[8px] px-2.5 py-1.5 text-[13px] leading-[1.65] transition-colors hover:text-[#72dec8]",
                activeNav === "guide"
                  ? "font-bold text-[#72dec8]"
                  : "font-normal text-[#f4faf8]"
              )}
            >
              {isAr ? "الدليل" : "Guide"}
            </Link>

            <Link
              href="/help"
              onClick={closeMenus}
              className={cn(
                "rounded-[8px] px-2.5 py-1.5 text-[13px] leading-[1.65] transition-colors hover:text-[#72dec8]",
                activeNav === "help"
                  ? "font-bold text-[#72dec8]"
                  : "font-normal text-[#f4faf8]"
              )}
            >
              {isAr ? "مركز المساعدة" : "Help"}
            </Link>

            <Link
              href="/support"
              onClick={closeMenus}
              className={cn(
                "rounded-[8px] px-2.5 py-1.5 text-[13px] leading-[1.65] transition-colors hover:text-[#72dec8]",
                activeNav === "support"
                  ? "font-bold text-[#72dec8]"
                  : "font-normal text-[#f4faf8]"
              )}
            >
              {isAr ? "الدعم الفني" : "Support"}
            </Link>
          </nav>

          {/* Actions: Theme + Language + Sign In + Start CTA ONLY */}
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
                      className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] text-[#cbe5df] transition-colors hover:bg-white/10 hover:text-white"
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
                      className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] text-[#cbe5df] transition-colors hover:bg-white/10 hover:text-white"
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
              href="/sign-in"
              onClick={closeMenus}
              className="hidden whitespace-nowrap rounded-[8px] border border-white/15 px-[14px] py-[8px] text-[13px] font-semibold leading-[1.4] text-[#f4faf8] transition-colors hover:border-[#72dec8]/50 hover:text-[#72dec8] sm:inline-flex"
            >
              {isAr ? "تسجيل الدخول" : "Sign in"}
            </Link>

            <Link
              href="/setup/account"
              onClick={closeMenus}
              className="flex h-[42px] items-center justify-center rounded-[8px] bg-[#72dec8] px-[20px] text-[14px] font-bold leading-[1.65] text-[#0b2925] transition-colors hover:bg-[#8be7d4] max-sm:h-[38px] max-sm:px-[14px] max-sm:text-[13px]"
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

        {/* Mobile Overlay Drawer (Zero workspace bypass links) */}
        {mobileNavOpen && (
          <div className="animate-in fade-in-0 slide-in-from-top-1 absolute inset-x-3 top-[calc(100%+6px)] z-50 flex flex-col gap-[8px] rounded-[20px] border border-white/12 bg-[#0b2925]/98 px-[20px] py-[18px] shadow-2xl backdrop-blur-md duration-150 lg:hidden">
            <Link
              href="/"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#f4faf8]"
            >
              {isAr ? "الرئيسية" : "Home"}
            </Link>

            <button
              type="button"
              onClick={() => setMobileSolutionsOpen((p) => !p)}
              className="flex w-full cursor-pointer items-center justify-between py-[6px] text-[14px] font-bold text-[#72dec8]"
            >
              <span>{isAr ? "الحلول" : "Solutions"}</span>
              <ChevronDownIcon
                className={cn(
                  "size-4 transition-transform",
                  mobileSolutionsOpen && "rotate-180"
                )}
              />
            </button>

            {mobileSolutionsOpen && (
              <div className="grid grid-cols-1 gap-1 rounded-[12px] bg-white/5 p-2 sm:grid-cols-2">
                {SOLUTION_DROPDOWN_ITEMS.map((item) => (
                  <Link
                    key={item.sectionId}
                    href={item.href ?? `/#${item.sectionId}`}
                    onClick={(e) => {
                      if (item.href) {
                        closeMenus();
                      } else {
                        handleSolutionNavigate(e, item.sectionId);
                      }
                    }}
                    className="rounded-[8px] px-2.5 py-2 text-[13px] font-semibold text-[#d6ebe7] hover:bg-white/10 hover:text-white"
                  >
                    {isAr ? item.ar : item.en}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href="/pricing"
              onClick={closeMenus}
              className="inline-flex items-center gap-[6px] py-[6px] text-[14px] font-bold text-[#f4faf8]"
            >
              <span>{isAr ? "الباقات والأسعار" : "Plans & pricing"}</span>
            </Link>
            <Link
              href="/guide"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#f4faf8]"
            >
              {isAr ? "الدليل" : "Guide"}
            </Link>
            <Link
              href="/help"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#f4faf8]"
            >
              {isAr ? "مركز المساعدة" : "Help center"}
            </Link>
            <Link
              href="/complaints"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#f4faf8]"
            >
              {isAr ? "منصة الشكاوى" : "Complaints"}
            </Link>
            <Link
              href="/support"
              onClick={closeMenus}
              className="py-[6px] text-[14px] font-bold text-[#f4faf8]"
            >
              {isAr ? "الدعم الفني وخدمة العملاء" : "Support & customer care"}
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-[12px] border-t border-white/10 pt-[10px]">
              <Link
                href="/sign-in"
                onClick={closeMenus}
                className="text-[13px] font-bold text-[#72dec8]"
              >
                {isAr ? "تسجيل الدخول" : "Sign in"}
              </Link>
              <div className="flex items-center gap-[8px]">
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className="rounded-[8px] bg-white/10 px-2.5 py-1 text-[12px] text-[#cbe5df]"
                >
                  {isDark ? (isAr ? "فاتح" : "Light") : isAr ? "داكن" : "Dark"}
                </button>
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="rounded-[8px] bg-white/10 px-2.5 py-1 text-[12px] text-[#cbe5df]"
                >
                  {isAr ? "EN" : "عربي"}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex flex-1 flex-col">{children}</main>

      <FloatingSideActions isAr={isAr} />

      {/* Full Connected 5-Column Footer (Public anchors & pages) */}
      <footer className="mt-auto w-full border-t border-[#dce6e4] bg-[#eef5f3] dark:border-line dark:bg-surface">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[36px] px-[80px] pb-[28px] pt-[48px] max-xl:px-[32px] max-sm:px-[16px]">
          <div className="flex flex-wrap items-center justify-between gap-[24px]">
            <div className="flex flex-col items-start gap-[4px]">
              <div className="flex items-center gap-[9px]">
                <div className="flex items-center justify-center rounded-[8px] bg-[#72dec8] p-[6px]">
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
              <p className="text-[13px] font-semibold text-firm">
                {isAr
                  ? "منصة إدارة مكاتب المحاماة"
                  : "Law Firm Management Platform"}
              </p>
            </div>

            <div className="flex flex-col gap-[4px]">
              <p className="text-[16px] font-bold text-firm">
                {isAr ? "منصة قضايانا السحابية" : "Qadayana Cloud Platform"}
              </p>
              <p className="text-[14px] text-[#4b5e5a] dark:text-j2-muted">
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
                  { href: "/#solutions", ar: "الحلول المتكاملة", en: "All solutions" },
                  { href: "/#plans", ar: "الباقات والأسعار", en: "Plans & pricing" },
                  { href: "/guide", ar: "الدليل والتشغيل", en: "System guide" },
                  { href: "/tour", ar: "جولة في المنصة", en: "Product tour" },
                ],
              },
              {
                titleAr: "الحلول القانونية",
                titleEn: "Legal Solutions",
                links: [
                  { href: "/#solution-cases", ar: "إدارة القضايا", en: "Matters" },
                  { href: "/#solution-hearings", ar: "الجلسات والمواعيد", en: "Hearings" },
                  { href: "/#solution-docs", ar: "المستندات", en: "Documents" },
                  { href: "/#solution-lawyers", ar: "المحامون والموكلون", en: "Lawyers & clients" },
                ],
              },
              {
                titleAr: "الفوترة والصلاحيات",
                titleEn: "Finance & Governance",
                links: [
                  { href: "/#solution-billing", ar: "الفواتير والحسابات", en: "Billing & accounts" },
                  { href: "/#solution-governance", ar: "بوابة المحامي والصلاحيات", en: "Lawyer portal & roles" },
                  { href: "/#about", ar: "الإحصائيات والتقارير", en: "Analytics" },
                  { href: "/pricing", ar: "مقارنة الباقات", en: "Compare plans" },
                ],
              },
              {
                titleAr: "البدء والدخول",
                titleEn: "Get Started",
                links: [
                  { href: "/setup/account", ar: "ابدأ مع قضايانا", en: "Register your firm" },
                  { href: "/sign-in", ar: "تسجيل الدخول", en: "Sign in" },
                  { href: "/recovery", ar: "استعادة الحساب", en: "Account recovery" },
                ],
              },
              {
                titleAr: "المساعدة والالتزام القانوني",
                titleEn: "Help & Legal",
                links: [
                  { href: "/help", ar: "مركز المساعدة", en: "Help center" },
                  { href: "/terms", ar: "اتفاقية الاستخدام", en: "Terms of use" },
                  { href: "/privacy", ar: "سياسة الخصوصية", en: "Privacy policy" },
                  { href: "/complaints", ar: "منصة الشكاوى", en: "Complaints platform" },
                  { href: "/support", ar: "الدعم الفني والتذاكر", en: "Technical support" },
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
                      className="text-[13px] text-[#4b5e5a] transition-colors hover:text-firm dark:text-j2-muted"
                    >
                      {isAr ? lnk.ar : lnk.en}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Arab Countries & Dual Language Support + Social Platforms */}
          <div className="grid grid-cols-1 gap-[18px] rounded-[16px] border border-[#dce6e4] bg-white/80 p-[20px] lg:grid-cols-2 dark:border-line dark:bg-raised/70">
            <div className="flex flex-col gap-[8px]">
              <div className="flex flex-wrap items-center gap-[8px]">
                <span className="inline-flex items-center gap-[6px] rounded-full bg-firm-soft px-[12px] py-[4px] text-[12px] font-bold text-firm">
                  <GlobeIcon className="size-3.5" />
                  <span>
                    {isAr
                      ? "مدعوم في جميع الدول العربية · العربية والإنجليزية"
                      : "Supported in all Arab countries · Arabic & English"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="cursor-pointer rounded-full border border-[#dce6e4] bg-white px-[10px] py-[3px] text-[11px] font-bold text-ink transition-colors hover:border-firm hover:text-firm dark:border-line dark:bg-surface"
                >
                  {isAr ? "تبديل إلى English" : "Switch to العربية"}
                </button>
              </div>
              <p className="text-[12px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "يعمل بكفاءة لمكاتب المحاماة في السعودية، الإمارات، مصر، الكويت، قطر، البحرين، عُمان، الأردن، وجميع الدول العربية بواجهتَي العربية والإنجليزية."
                  : "Built for law firms across Saudi Arabia, UAE, Egypt, Kuwait, Qatar, Bahrain, Oman, Jordan, and all Arab countries in both Arabic and English."}
              </p>
            </div>

            <div className="flex flex-col justify-center gap-[10px]">
              <span className="text-[13px] font-bold text-[#161b26] dark:text-ink">
                {isAr ? "تابع قضايانا عبر المنصات الرسمية" : "Follow Qadayana on social platforms"}
              </span>
              <div className="flex flex-wrap items-center gap-[8px]">
                {[
                  {
                    id: "youtube",
                    href: "https://youtube.com/@qadayana",
                    ar: "يوتيوب",
                    en: "YouTube",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                      </svg>
                    ),
                  },
                  {
                    id: "facebook",
                    href: "https://facebook.com/qadayana",
                    ar: "فيسبوك",
                    en: "Facebook",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
                      </svg>
                    ),
                  },
                  {
                    id: "instagram",
                    href: "https://instagram.com/qadayana",
                    ar: "إنستجرام",
                    en: "Instagram",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm9.8 1.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                      </svg>
                    ),
                  },
                  {
                    id: "x",
                    href: "https://x.com/qadayana",
                    ar: "إكس",
                    en: "X",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                        <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.4L6.4 22H3.3l7.3-8.4L1 2h6.4l4.4 5.8L18.9 2Zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20Z" />
                      </svg>
                    ),
                  },
                  {
                    id: "tiktok",
                    href: "https://tiktok.com/@qadayana",
                    ar: "تيك توك",
                    en: "TikTok",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                        <path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.6a2.9 2.9 0 1 1-2-2.7V9.4a6.4 6.4 0 1 0 5.4 6.3V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9l-1-.2Z" />
                      </svg>
                    ),
                  },
                  {
                    id: "linkedin",
                    href: "https://linkedin.com/company/qadayana",
                    ar: "لينكدإن",
                    en: "LinkedIn",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                        <path d="M4.98 3.5a2.5 2.5 0 1 1-.02 5 2.5 2.5 0 0 1 .02-5ZM3 9.5h4v12H3v-12Zm7 0h3.8v1.7h.1a4.2 4.2 0 0 1 3.8-2c4 0 4.8 2.7 4.8 6.1v6.2h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.6h-4v-12Z" />
                      </svg>
                    ),
                  },
                ].map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={isAr ? soc.ar : soc.en}
                    className="inline-flex items-center gap-[6px] rounded-[10px] border border-[#dce6e4] bg-white px-[11px] py-[6px] text-[12px] font-bold text-[#161b26] transition-all hover:-translate-y-0.5 hover:border-firm hover:text-firm dark:border-line dark:bg-surface dark:text-ink"
                  >
                    <span className="text-firm">{soc.icon}</span>
                    <span>{isAr ? soc.ar : soc.en}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-[#dce6e4] dark:bg-line" />

          <div className="flex flex-wrap items-center justify-between gap-[16px] text-[12px] text-[#4b5e5a] dark:text-j2-muted max-xl:pe-[64px]">
            <p className="font-latin">
              {isAr
                ? "© 2026 قضايانا. جميع الحقوق محفوظة."
                : "© 2026 Qadayana. All rights reserved."}
            </p>
            <div className="flex flex-wrap items-center gap-[12px]">
              <Link href="/help" className="hover:text-firm hover:underline">
                {isAr ? "مركز المساعدة" : "Help center"}
              </Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-firm hover:underline">
                {isAr ? "اتفاقية الاستخدام" : "Terms of use"}
              </Link>
              <span>·</span>
              <Link href="/privacy" className="hover:text-firm hover:underline">
                {isAr ? "سياسة الخصوصية" : "Privacy policy"}
              </Link>
              <span>·</span>
              <Link href="/complaints" className="hover:text-firm hover:underline">
                {isAr ? "منصة الشكاوى" : "Complaints"}
              </Link>
              <span>·</span>
              <button
                type="button"
                data-testid="footer-scroll-top-button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label={isAr ? "العودة إلى الأعلى" : "Scroll to top"}
                className="inline-flex cursor-pointer items-center gap-[4px] rounded-full bg-[#e1eeeb] px-[10px] py-[4px] text-[11px] font-semibold text-[#0e6b5e] transition-colors hover:bg-firm hover:text-on-firm dark:bg-[#122e29] dark:text-[#72dec8] dark:hover:bg-firm dark:hover:text-on-firm"
              >
                <span>{isAr ? "للأعلى" : "Top"}</span>
                <ArrowUpIcon className="size-[12px]" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
