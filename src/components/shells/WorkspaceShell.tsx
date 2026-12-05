"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { cn } from "cn";
import { useAppStore, UserRole } from "@/lib/store";
import { J2BrandMark } from "@/components/shared/Jam3takPrimitives";
import { J2JusticeLoader } from "@/components/shared/JusticeLoader";
import { DateClockPopover } from "@/components/shared/DateClockPopover";
import { PlanQuotaPopover } from "@/components/shared/PlanQuotaPopover";
import { WorkspaceBreadcrumbs } from "@/components/shells/WorkspaceBreadcrumbs";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ActivityIcon,
  ArrowLeftRightIcon,
  BarChart3Icon,
  BriefcaseIcon,
  Building2Icon,
  CalendarClockIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  GlobeIcon,
  HeadphonesIcon,
  HomeIcon,
  LayoutGridIcon,
  LogOutIcon,
  MenuIcon,
  MoonIcon,
  PaletteIcon,
  PieChartIcon,
  ReceiptTextIcon,
  ScaleIcon,
  SettingsIcon,
  ShieldCheckIcon,
  SunIcon,
  TagIcon,
  UserCheckIcon,
  UserCogIcon,
  UsersIcon,
} from "lucide-react";

export type ShellMode = "firm" | "admin" | "lawyer";

interface NavItem {
  id: string;
  href: string;
  labelAr: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
  sectionAr?: string;
  sectionEn?: string;
}

const FIRM_NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    href: "/firm",
    labelAr: "الرئيسية",
    labelEn: "Home",
    icon: HomeIcon,
    sectionAr: "نظرة عامة",
    sectionEn: "Overview",
  },
  {
    id: "matters",
    href: "/firm/matters",
    labelAr: "القضايا",
    labelEn: "Matters",
    icon: BriefcaseIcon,
    sectionAr: "العمل القانوني",
    sectionEn: "Legal operations",
  },
  {
    id: "hearings",
    href: "/firm/hearings",
    labelAr: "الجلسات",
    labelEn: "Hearings",
    icon: CalendarClockIcon,
  },
  {
    id: "documents",
    href: "/firm/documents",
    labelAr: "المستندات",
    labelEn: "Documents",
    icon: FileTextIcon,
  },
  {
    id: "clients",
    href: "/firm/clients",
    labelAr: "الموكلون",
    labelEn: "Clients",
    icon: Building2Icon,
  },
  {
    id: "lawyers",
    href: "/firm/lawyers",
    labelAr: "المحامون",
    labelEn: "Lawyers",
    icon: ScaleIcon,
    sectionAr: "الفريق والصلاحيات",
    sectionEn: "Team & roles",
  },
  {
    id: "staff",
    href: "/firm/staff",
    labelAr: "الموظفون",
    labelEn: "Staff",
    icon: UserCogIcon,
  },
  {
    id: "members",
    href: "/firm/members",
    labelAr: "إدارة الأعضاء",
    labelEn: "Members",
    icon: UserCheckIcon,
  },
  {
    id: "permissions",
    href: "/firm/permissions",
    labelAr: "الأدوار والصلاحيات",
    labelEn: "Permissions",
    icon: ShieldCheckIcon,
  },
  {
    id: "lawyer-space",
    href: "/lawyer",
    labelAr: "صفحة المحامي",
    labelEn: "Lawyer space",
    icon: ScaleIcon,
  },
  {
    id: "analytics",
    href: "/firm/analytics",
    labelAr: "التقارير والتحليلات",
    labelEn: "Analytics",
    icon: PieChartIcon,
    sectionAr: "المالية والرقابة",
    sectionEn: "Finance & governance",
  },
  {
    id: "invoices",
    href: "/firm/invoices",
    labelAr: "الفواتير والتحصيل",
    labelEn: "Invoices",
    icon: ReceiptTextIcon,
  },
  {
    id: "billing",
    href: "/firm/billing",
    labelAr: "الاشتراك والباقة",
    labelEn: "Subscription",
    icon: CreditCardIcon,
  },
  {
    id: "tickets",
    href: "/firm/tickets",
    labelAr: "تذاكر الدعم",
    labelEn: "Support queue",
    icon: HeadphonesIcon,
  },
  {
    id: "audit",
    href: "/firm/audit",
    labelAr: "سجل النشاط والرقابة",
    labelEn: "Audit log",
    icon: ActivityIcon,
  },
  {
    id: "branding",
    href: "/firm/branding",
    labelAr: "هوية المكتب",
    labelEn: "Branding",
    icon: PaletteIcon,
  },
  {
    id: "settings",
    href: "/firm/settings",
    labelAr: "إعدادات المكتب",
    labelEn: "Settings",
    icon: SettingsIcon,
  },
];

const ADMIN_NAV_ITEMS: NavItem[] = [
  {
    id: "admin-overview",
    href: "/admin",
    labelAr: "الرئيسية",
    labelEn: "Home",
    icon: HomeIcon,
    sectionAr: "نظرة عامة",
    sectionEn: "Overview",
  },
  {
    id: "admin-firms",
    href: "/admin/firms",
    labelAr: "مكاتب المحاماة",
    labelEn: "Law firms",
    icon: Building2Icon,
    sectionAr: "المكاتب والاشتراكات",
    sectionEn: "Firms & plans",
  },
  {
    id: "admin-plans",
    href: "/admin/plans",
    labelAr: "الباقات والتسعير",
    labelEn: "Plans & pricing",
    icon: TagIcon,
  },
  {
    id: "admin-subscriptions",
    href: "/admin?tab=subscriptions",
    labelAr: "الاشتراكات والطلبات",
    labelEn: "Subscriptions",
    icon: FileSpreadsheetIcon,
  },
  {
    id: "admin-billing",
    href: "/admin?tab=billing",
    labelAr: "الفواتير والتحصيل",
    labelEn: "Billing & revenue",
    icon: CreditCardIcon,
  },
  {
    id: "admin-members",
    href: "/admin/members",
    labelAr: "الموظفون وأعضاء المنصة",
    labelEn: "Staff & platform team",
    icon: UsersIcon,
    sectionAr: "الفريق والصلاحيات",
    sectionEn: "Team & permissions",
  },
  {
    id: "admin-permissions",
    href: "/admin/permissions",
    labelAr: "صلاحيات المنصة",
    labelEn: "Permissions",
    icon: ShieldCheckIcon,
  },
  {
    id: "admin-analytics",
    href: "/admin?tab=analytics",
    labelAr: "التقارير والتحليلات",
    labelEn: "Analytics",
    icon: BarChart3Icon,
    sectionAr: "المتابعة والإعدادات",
    sectionEn: "Operations & settings",
  },
  {
    id: "admin-tickets",
    href: "/admin?tab=tickets",
    labelAr: "تذاكر الدعم",
    labelEn: "Support queue",
    icon: HeadphonesIcon,
  },
  {
    id: "admin-audit",
    href: "/admin?tab=audit",
    labelAr: "سجل النشاط والرقابة",
    labelEn: "Audit log",
    icon: ActivityIcon,
  },
  {
    id: "admin-settings",
    href: "/admin?tab=settings",
    labelAr: "إعدادات المنصة",
    labelEn: "Settings",
    icon: SettingsIcon,
  },
];

const LAWYER_NAV_ITEMS: NavItem[] = [
  {
    id: "lawyer-overview",
    href: "/lawyer",
    labelAr: "صفحة المحامي",
    labelEn: "Lawyer space",
    icon: ScaleIcon,
  },
  {
    id: "lawyer-matters",
    href: "/lawyer?tab=matters",
    labelAr: "قضاياي",
    labelEn: "My matters",
    icon: BriefcaseIcon,
  },
  {
    id: "lawyer-clients",
    href: "/lawyer?tab=clients",
    labelAr: "موكليّ",
    labelEn: "My clients",
    icon: Building2Icon,
  },
  {
    id: "lawyer-hearings",
    href: "/lawyer?tab=hearings",
    labelAr: "جلساتي",
    labelEn: "My hearings",
    icon: CalendarClockIcon,
  },
  {
    id: "lawyer-documents",
    href: "/lawyer?tab=documents",
    labelAr: "مستنداتي",
    labelEn: "My documents",
    icon: FileTextIcon,
  },
];

const emptySubscribe = () => () => {};

export function WorkspaceShell({
  mode,
  useFirmBrandTitle = false,
  activeNavId,
  children,
}: {
  mode: ShellMode;
  useFirmBrandTitle?: boolean;
  activeNavId?: string;
  extraTopActions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { state, toggleLocale, toggleSidebarOpen, setRole } = useAppStore();
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const sidebarExpanded = state.sidebarOpen;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [signOutConfirmOpen, setSignOutConfirmOpen] = useState(false);
  const [transitionState, setTransitionState] = useState<{
    tone: "firm" | "admin";
    title: string;
    subtitle: string;
  } | null>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const isAr = state.locale === "ar";
  const isAdmin = mode === "admin";
  const isLawyer = mode === "lawyer";
  const isDark = isMounted && resolvedTheme === "dark";
  const navItems = isAdmin
    ? ADMIN_NAV_ITEMS
    : isLawyer
    ? LAWYER_NAV_ITEMS
    : FIRM_NAV_ITEMS;
  const showRightChevron = (isAr && sidebarExpanded) || (!isAr && !sidebarExpanded);

  // Apply firm branding ONLY to Firm & Lawyer workspace (never to Admin!)
  const firmThemeAttr =
    !isAdmin && state.firmProfile.accent === "indigo" ? "indigo" : undefined;

  const profileHref = isAdmin ? "/admin/profile" : "/firm/profile";

  const makeInitials = (text: string, fallback: string) => {
    const parts = text.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
    }
    return text.trim().slice(0, 2).toUpperCase() || fallback;
  };

  const firmDisplayName =
    state.ownerName || (isAr ? "سارة الرشيد" : "Sara Al-Rashid");
  const adminDisplayName =
    state.ownerName && state.ownerName !== "سارة الرشيد"
      ? state.ownerName
      : isAr
      ? "عمر حسن"
      : "Omar Hassan";
  const activeLawyer =
    state.lawyers.find((l) => l.id === state.activeLawyerId) ??
    state.lawyers[0];
  const lawyerDisplayName = activeLawyer
    ? isAr
      ? activeLawyer.nameAr
      : activeLawyer.nameEn
    : firmDisplayName;

  const accountInfo =
    mode === "admin"
      ? {
          initials: makeInitials(adminDisplayName, isAr ? "عح" : "OH"),
          name: adminDisplayName,
          role: isAr ? "مشرف المنصة" : "Platform administrator",
          workspace: isAr ? "إدارة قضايانا" : "Qadayana Admin",
        }
      : mode === "lawyer"
      ? {
          initials: makeInitials(lawyerDisplayName, isAr ? "مح" : "LW"),
          name: lawyerDisplayName,
          role: activeLawyer
            ? isAr
              ? `${activeLawyer.roleTitleAr} · ${activeLawyer.badgeAr}`
              : `${activeLawyer.roleTitleEn} · ${activeLawyer.badgeEn}`
            : isAr
            ? "محامٍ"
            : "Attorney",
          workspace: isAr
            ? state.firmProfile.nameAr
            : state.firmProfile.nameEn,
        }
      : {
          initials: makeInitials(firmDisplayName, isAr ? "سر" : "SR"),
          name: firmDisplayName,
          role: isAr ? "مالكة المكتب · إدارة" : "Firm owner · Management",
          workspace: isAr
            ? state.firmProfile.nameAr
            : state.firmProfile.nameEn,
        };

  const brandTitle =
    mode === "admin"
      ? isAr
        ? "قضايانا / الإدارة"
        : "Qadayana / Admin"
      : useFirmBrandTitle
      ? isAr
        ? state.firmProfile.nameAr
        : state.firmProfile.nameEn
      : isAr
      ? "قضايانا"
      : "Qadayana";

  const isItemActive = (item: NavItem) => {
    if (activeNavId) {
      return item.id === activeNavId;
    }
    if (
      item.href === "/firm" ||
      item.href === "/admin" ||
      item.href === "/lawyer"
    ) {
      return pathname === item.href;
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const triggerScaleTransition = ({
    href,
    role,
    replace = false,
    hardNavigate = false,
    tone,
    title,
    subtitle,
    delayMs = 650,
  }: {
    href: string;
    role?: UserRole;
    replace?: boolean;
    hardNavigate?: boolean;
    tone: "firm" | "admin";
    title: string;
    subtitle: string;
    delayMs?: number;
  }) => {
    setAccountOpen(false);
    setSignOutConfirmOpen(false);
    if (role) setRole(role);
    setTransitionState({ tone, title, subtitle });
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    navTimerRef.current = setTimeout(() => {
      if (hardNavigate && typeof window !== "undefined") {
        window.location.replace(href);
        return;
      }
      if (replace) {
        router.replace(href);
      } else {
        router.push(href);
      }
      setTimeout(() => setTransitionState(null), 200);
    }, delayMs);
  };

  const renderNavList = (expanded: boolean, onNavigate?: () => void) => (
    <div className="flex flex-col gap-[3px]">
      {navItems.map((item, idx) => {
        const active = isItemActive(item);
        const label = isAr ? item.labelAr : item.labelEn;
        const IconComp = item.icon;
        const sectionLabel = item.sectionAr
          ? isAr
            ? item.sectionAr
            : item.sectionEn
          : null;

        const linkEl = (
          <Link
            key={item.id}
            href={item.href}
            prefetch={false}
            onClick={onNavigate}
            aria-label={label}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex min-h-[38px] items-center rounded-[10px] py-[7px] text-[13.5px] font-semibold leading-[19px] transition-all",
              expanded ? "gap-[10px] px-[11px]" : "justify-center px-0",
              active
                ? isAdmin
                  ? "bg-admin-soft text-admin"
                  : "bg-identity-tint text-identity-accent"
                : "text-ink/85 hover:bg-raised hover:text-ink"
            )}
          >
            <span
              className={cn(
                "flex size-[18px] shrink-0 items-center justify-center transition-colors",
                active
                  ? isAdmin
                    ? "text-admin"
                    : "text-identity-accent"
                  : "text-j2-muted group-hover:text-ink"
              )}
            >
              <IconComp className="size-[17px]" />
            </span>
            {expanded && <span className="truncate">{label}</span>}
          </Link>
        );

        const wrappedLink = !expanded ? (
          <Tooltip key={item.id}>
            <TooltipTrigger render={linkEl} />
            <TooltipContent side={isAr ? "left" : "right"}>
              {label}
            </TooltipContent>
          </Tooltip>
        ) : (
          linkEl
        );

        if (!sectionLabel) {
          return wrappedLink;
        }

        return (
          <React.Fragment key={item.id}>
            {idx > 0 && (
              <div
                className={cn(
                  "my-[5px] border-t border-line/70",
                  expanded ? "pt-[8px]" : "pt-[4px]"
                )}
              >
                {expanded && (
                  <p className="px-[11px] pb-[4px] text-[10.5px] font-bold tracking-[0.03em] text-j2-muted">
                    {sectionLabel}
                  </p>
                )}
              </div>
            )}
            {idx === 0 && expanded && (
              <p className="px-[11px] pb-[3px] pt-[2px] text-[10.5px] font-bold tracking-[0.03em] text-j2-muted">
                {sectionLabel}
              </p>
            )}
            {wrappedLink}
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <div
      data-firm-theme={firmThemeAttr}
      className="flex h-dvh flex-col overflow-hidden bg-canvas text-ink"
    >
      {/* Full-screen Animated Legal Scale Loader for logout & workspace transitions */}
      {transitionState && (
        <J2JusticeLoader
          tone={transitionState.tone}
          title={transitionState.title}
          subtitle={transitionState.subtitle}
        />
      )}

      {/* Fixed Top Navbar: locked outside scroll container */}
      <header className="z-30 flex h-[59px] w-full shrink-0 items-center justify-between gap-[12px] border-b border-line bg-surface px-[24px] py-[10px] max-sm:px-[14px]">
        <div className="flex items-center gap-[12px]">
          {navItems.length > 0 && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <button
                    type="button"
                    aria-label={isAr ? "فتح القائمة" : "Open navigation"}
                    className="hidden size-[38px] items-center justify-center rounded-[10px] text-ink hover:bg-raised max-md:inline-flex"
                  />
                }
              >
                <MenuIcon className="size-5" />
              </SheetTrigger>
              <SheetContent
                side={isAr ? "right" : "left"}
                className="w-[248px] bg-surface p-[14px]"
              >
                <SheetTitle className="mb-3 px-2 text-[16px] font-bold text-ink">
                  {brandTitle}
                </SheetTitle>
                {renderNavList(true, () => setMobileMenuOpen(false))}
              </SheetContent>
            </Sheet>
          )}

          <Link
            href={mode === "admin" ? "/admin" : mode === "lawyer" ? "/lawyer" : "/firm"}
            className="flex items-center gap-[8px]"
          >
            <J2BrandMark
              tone={isAdmin ? "admin" : "firm"}
              size="md"
              logoUrl={!isAdmin ? state.firmProfile.customLogoDataUrl : null}
            />
            <span className="text-[19px] font-bold leading-[26px] text-ink">
              {brandTitle}
            </span>
          </Link>
        </div>

        {/* End Utilities ONLY: Theme Icon, Language Icon, Date, User Account */}
        <div className="flex items-center gap-[6px] sm:gap-[10px]">
          {/* Theme Icon-Only Toggle (no button border) */}
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  data-testid="theme-icon-toggle"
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

          {/* Clean Globe Language Icon-Only Toggle */}
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  data-testid="locale-icon-toggle"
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

          {/* Divider hairline */}
          <span className="hidden h-[20px] w-px bg-line sm:block" aria-hidden="true" />

          {/* Current Subscription Plan & Remaining Quotas Popover (Firm & Lawyer) */}
          {!isAdmin && (
            <>
              <PlanQuotaPopover isAr={isAr} />
              <span className="hidden h-[20px] w-px bg-line sm:block" aria-hidden="true" />
            </>
          )}

          {/* Interactive Calendar (Hijri + Gregorian) & 3-Country Clock Popover */}
          <DateClockPopover
            isAr={isAr}
            tone={isAdmin ? "admin" : "firm"}
          />

          <span className="hidden h-[20px] w-px bg-line sm:block" aria-hidden="true" />

          {/* Clean User Account Trigger + Polished Account Popover */}
          <Popover open={accountOpen} onOpenChange={setAccountOpen}>
            <PopoverTrigger
              render={
                <button
                  type="button"
                  data-testid="account-menu-trigger"
                  aria-label={isAr ? "حسابي" : "My account"}
                  className={cn(
                    "flex h-[38px] cursor-pointer items-center gap-[8px] rounded-full border bg-raised/80 ps-[4px] pe-[10px] transition-all hover:bg-raised",
                    accountOpen
                      ? isAdmin
                        ? "border-admin/45 ring-2 ring-admin/15"
                        : "border-identity-accent/45 ring-2 ring-identity-accent/15"
                      : "border-line hover:border-ink/20"
                  )}
                />
              }
            >
              <div className="relative shrink-0">
                <div
                  className={cn(
                    "flex size-[30px] items-center justify-center rounded-full text-[11px] font-bold",
                    isAdmin
                      ? "bg-admin text-on-admin"
                      : "bg-identity-accent text-identity-on-accent"
                  )}
                >
                  {accountInfo.initials}
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -end-0.5 size-[8px] rounded-full border border-surface bg-success"
                />
              </div>
              <div className="hidden flex-col items-start text-start sm:flex">
                <span className="max-w-[130px] truncate text-[12px] font-bold leading-[15px] text-ink">
                  {accountInfo.name}
                </span>
                <span className="max-w-[130px] truncate text-[10px] font-normal leading-[13px] text-j2-muted">
                  {accountInfo.role}
                </span>
              </div>
              <ChevronDownIcon
                className={cn(
                  "size-3.5 shrink-0 text-j2-muted transition-transform duration-150",
                  accountOpen && "rotate-180 text-ink"
                )}
              />
            </PopoverTrigger>

            <PopoverContent
              align={isAr ? "start" : "end"}
              className="w-[310px] overflow-hidden rounded-[20px] border border-line bg-surface p-0 shadow-xl"
            >
              {/* Profile Header Card */}
              <div
                className={cn(
                  "flex items-center gap-[12px] border-b border-line px-[16px] py-[14px]",
                  isAdmin ? "bg-admin-soft/50" : "bg-identity-tint/50"
                )}
              >
                <div
                  className={cn(
                    "flex size-[44px] shrink-0 items-center justify-center rounded-full text-[14px] font-bold shadow-xs",
                    isAdmin
                      ? "bg-admin text-on-admin"
                      : "bg-identity-accent text-identity-on-accent"
                  )}
                >
                  {accountInfo.initials}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[1px]">
                  <span className="truncate text-[15px] font-bold text-ink">
                    {accountInfo.name}
                  </span>
                  <span className="truncate text-[12px] text-j2-muted">
                    {accountInfo.role}
                  </span>
                  <div className="mt-[2px] flex items-center gap-[5px]">
                    <span className="size-[7px] rounded-full bg-success" />
                    <span className="truncate text-[11px] font-medium text-j2-muted">
                      {accountInfo.workspace}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Flat Action List */}
              <div className="flex flex-col gap-[2px] p-[8px]">
                <Link
                  href={profileHref}
                  prefetch={false}
                  onClick={() => setAccountOpen(false)}
                  className="flex items-center gap-[10px] rounded-[10px] px-[10px] py-[8px] text-[13px] font-semibold text-ink transition-colors hover:bg-raised"
                >
                  <UserCogIcon className="size-4 text-j2-muted" />
                  <span>{isAr ? "الملف الشخصي" : "Personal profile"}</span>
                </Link>

                {mode === "firm" && (
                  <>
                    <Link
                      href="/firm/billing"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-[10px] rounded-[10px] px-[10px] py-[8px] text-[13px] font-semibold text-ink transition-colors hover:bg-raised"
                    >
                      <CreditCardIcon className="size-4 text-j2-muted" />
                      <span>{isAr ? "الاشتراك والفوترة" : "Billing & plan"}</span>
                    </Link>
                    <Link
                      href="/firm/permissions"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-[10px] rounded-[10px] px-[10px] py-[8px] text-[13px] font-semibold text-ink transition-colors hover:bg-raised"
                    >
                      <ShieldCheckIcon className="size-4 text-j2-muted" />
                      <span>{isAr ? "الأدوار والصلاحيات" : "Roles & permissions"}</span>
                    </Link>
                  </>
                )}

                {mode === "admin" && (
                  <>
                    <Link
                      href="/admin/plans"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-[10px] rounded-[10px] px-[10px] py-[8px] text-[13px] font-semibold text-ink transition-colors hover:bg-raised"
                    >
                      <CreditCardIcon className="size-4 text-j2-muted" />
                      <span>{isAr ? "الباقات والتسعير" : "Plans & pricing"}</span>
                    </Link>
                    <Link
                      href="/admin/permissions"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-[10px] rounded-[10px] px-[10px] py-[8px] text-[13px] font-semibold text-ink transition-colors hover:bg-raised"
                    >
                      <ShieldCheckIcon className="size-4 text-j2-muted" />
                      <span>{isAr ? "صلاحيات الفريق" : "Team permissions"}</span>
                    </Link>
                  </>
                )}

                {mode === "lawyer" && (
                  <Link
                    href="/firm"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-[10px] rounded-[10px] px-[10px] py-[8px] text-[13px] font-semibold text-ink transition-colors hover:bg-raised"
                  >
                    <Building2Icon className="size-4 text-j2-muted" />
                    <span>{isAr ? "لوحة مكتب المحاماة" : "Law firm console"}</span>
                  </Link>
                )}

                {/* Switch Workspace Menu Section with Scale Transition */}
                <div className="my-[4px] border-t border-line pt-[6px]">
                  <p className="flex items-center gap-[6px] px-[10px] pb-[4px] text-[11px] font-bold text-j2-muted">
                    <ArrowLeftRightIcon className="size-3" />
                    <span>{isAr ? "الانتقال إلى مساحة أخرى" : "Switch workspace"}</span>
                  </p>

                  {[
                    {
                      href: "/firm",
                      role: "firm" as UserRole,
                      tone: "firm" as const,
                      active: mode === "firm",
                      label: isAr ? "مساحة المكتب" : "Firm workspace",
                    },
                    {
                      href: "/lawyer",
                      role: "lawyer" as UserRole,
                      tone: "firm" as const,
                      active: mode === "lawyer",
                      label: isAr ? "صفحة المحامي" : "Lawyer workspace",
                    },
                    {
                      href: "/admin",
                      role: "admin" as UserRole,
                      tone: "admin" as const,
                      active: mode === "admin",
                      label: isAr ? "إدارة المنصة" : "Platform console",
                    },
                  ].map((ws) => (
                    <button
                      key={ws.href}
                      type="button"
                      onClick={() =>
                        triggerScaleTransition({
                          href: ws.href,
                          role: ws.role,
                          tone: ws.tone,
                          title: isAr
                            ? `جاري الدخول إلى ${ws.label}`
                            : `Opening ${ws.label}`,
                          subtitle: isAr
                            ? "نضبط الميزان ونجهّز صلاحياتك..."
                            : "Balancing workspace permissions and files...",
                        })
                      }
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] px-[10px] py-[7px] text-start text-[13px] font-semibold text-ink transition-colors hover:bg-raised"
                    >
                      <span>{ws.label}</span>
                      {ws.active && (
                        <CheckIcon className="size-3.5 text-identity-accent" />
                      )}
                    </button>
                  ))}

                  <Link
                    href="/hub"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-[8px] rounded-[10px] px-[10px] py-[7px] text-[13px] font-semibold text-j2-muted transition-colors hover:bg-raised hover:text-ink"
                  >
                    <LayoutGridIcon className="size-3.5" />
                    <span>{isAr ? "دليل الشاشات" : "Screen hub"}</span>
                  </Link>
                </div>

                {/* Logout Action Row */}
                <div className="border-t border-line pt-[6px]">
                  <button
                    type="button"
                    data-testid="account-logout-trigger"
                    onClick={() => {
                      setAccountOpen(false);
                      setSignOutConfirmOpen(true);
                    }}
                    className="flex w-full cursor-pointer items-center gap-[10px] rounded-[10px] px-[10px] py-[8px] text-start text-[13px] font-bold text-critical transition-colors hover:bg-critical-soft"
                  >
                    <LogOutIcon className="size-4" />
                    <span>{isAr ? "تسجيل الخروج" : "Sign out"}</span>
                  </button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </header>

      {/* Refined Sign-Out Confirmation Pop-Up */}
      <AlertDialog
        open={signOutConfirmOpen}
        onOpenChange={setSignOutConfirmOpen}
      >
        <AlertDialogContent className="max-w-[400px] rounded-[22px] border border-line bg-surface p-[26px] text-center shadow-2xl">
          <AlertDialogHeader className="items-center gap-[10px] text-center">
            <div className="flex size-[52px] items-center justify-center rounded-full bg-critical-soft text-critical">
              <LogOutIcon className="size-6" />
            </div>
            <AlertDialogTitle className="text-[20px] font-bold text-ink">
              {isAr ? "هل تريد تسجيل الخروج؟" : "Sign out of Qadayana?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] leading-[20px] text-j2-muted">
              {isAr
                ? `سيتم إنهاء جلستك الحالية في «${accountInfo.workspace}» والعودة لصفحة تسجيل الدخول، مع الاحتفاظ بمسوداتك المحفوظة.`
                : `Your active session in “${accountInfo.workspace}” will end safely and return you to sign-in.`}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-4 grid grid-cols-2 gap-[10px] border-0 bg-transparent p-0 sm:grid-cols-2">
            <AlertDialogCancel className="h-[42px] w-full rounded-[12px] border-line bg-raised font-bold text-ink hover:bg-j2-neutral">
              {isAr ? "البقاء في الجلسة" : "Stay signed in"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setRole(isAdmin ? "admin" : "firm", "");
                triggerScaleTransition({
                  href: "/sign-in",
                  hardNavigate: true,
                  delayMs: 450,
                  tone: isAdmin ? "admin" : "firm",
                  title: isAr
                    ? "جاري تسجيل الخروج بأمان"
                    : "Signing out safely",
                  subtitle: isAr
                    ? "يتم إغلاق الجلسة والعودة إلى صفحة تسجيل الدخول..."
                    : "Securing session state and returning to sign-in...",
                });
              }}
              className="h-[42px] w-full rounded-[12px] bg-critical font-bold text-white hover:opacity-90"
            >
              {isAr ? "نعم، تسجيل الخروج" : "Yes, sign out"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Workspace Body: Locked Sidebar + Independently Scrollable Main Content */}
      <div className="flex min-h-0 flex-1 items-stretch overflow-hidden">
        {navItems.length > 0 && (
          <aside
            aria-label={isAr ? "التنقل الجانبي" : "Sidebar navigation"}
            className={cn(
              "group/rail relative z-20 hidden h-full shrink-0 border-e border-line bg-surface transition-[width] duration-200 ease-in-out md:block",
              sidebarExpanded ? "w-[228px]" : "w-[72px]"
            )}
          >
            <div className="relative flex h-full min-h-0 flex-col justify-between p-[12px]">
              {/* Subtle vertical rail highlight on seam hover */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-0 bottom-0 -end-[1px] w-[2px] opacity-0 transition-opacity duration-150 group-hover/rail:opacity-50",
                  isAdmin ? "bg-admin" : "bg-identity-accent"
                )}
              />

              <nav className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
                {renderNavList(sidebarExpanded)}
              </nav>

              {/* Seamless Border-Centered Notch Toggle Handle (50/50 on border line, not detached) */}
              <Tooltip>
                <TooltipTrigger
                  render={
                    <button
                      type="button"
                      data-testid="sidebar-edge-toggle"
                      aria-expanded={sidebarExpanded}
                      aria-label={
                        sidebarExpanded
                          ? isAr
                            ? "طي السايد بار"
                            : "Collapse sidebar"
                          : isAr
                          ? "فتح السايد بار"
                          : "Expand sidebar"
                      }
                      onClick={toggleSidebarOpen}
                      className={cn(
                        "absolute bottom-[78px] -end-[13px] z-20 flex size-[26px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-j2-muted ring-4 ring-canvas shadow-xs transition-colors duration-150",
                        isAdmin
                          ? "hover:border-admin hover:bg-admin-soft hover:text-admin"
                          : "hover:border-identity-accent hover:bg-identity-tint hover:text-identity-accent"
                      )}
                    />
                  }
                >
                  {showRightChevron ? (
                    <ChevronRightIcon className="size-3.5" />
                  ) : (
                    <ChevronLeftIcon className="size-3.5" />
                  )}
                </TooltipTrigger>
                <TooltipContent side={isAr ? "left" : "right"}>
                  {sidebarExpanded
                    ? isAr
                      ? "طي السايد بار"
                      : "Collapse sidebar"
                    : isAr
                    ? "فتح السايد بار"
                    : "Expand sidebar"}
                </TooltipContent>
              </Tooltip>

              {/* Refined User Profile Card in Sidebar Footer — Direct Link to Profile without Arrows */}
              <div className="mt-2 shrink-0 border-t border-line pt-[10px]">
                {sidebarExpanded ? (
                  <Link
                    href={profileHref}
                    prefetch={false}
                    data-testid="sidebar-profile-card"
                    className={cn(
                      "flex w-full items-center gap-[10px] rounded-[14px] border p-[9px] text-start transition-colors",
                      pathname === profileHref
                        ? isAdmin
                          ? "border-admin/40 bg-admin-soft/50"
                          : "border-identity-accent/40 bg-identity-tint/50"
                        : "border-line/80 bg-raised/70 hover:border-line hover:bg-raised"
                    )}
                  >
                    <div className="relative shrink-0">
                      <div
                        className={cn(
                          "flex size-[36px] items-center justify-center rounded-full text-[12px] font-bold",
                          isAdmin
                            ? "bg-admin-soft text-admin"
                            : "bg-identity-tint text-identity-accent"
                        )}
                      >
                        {accountInfo.initials}
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 -end-0.5 size-[10px] rounded-full border-2 border-surface bg-success"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-[13px] font-bold leading-[17px] text-ink">
                        {accountInfo.name}
                      </span>
                      <span className="truncate text-[11px] leading-[15px] text-j2-muted">
                        {accountInfo.workspace}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Link
                          href={profileHref}
                          prefetch={false}
                          data-testid="sidebar-profile-card"
                          aria-label={accountInfo.name}
                          className={cn(
                            "relative mx-auto flex size-[40px] items-center justify-center rounded-full border transition-colors",
                            pathname === profileHref
                              ? isAdmin
                                ? "border-admin bg-admin-soft"
                                : "border-identity-accent bg-identity-tint"
                              : "border-line/80 bg-raised hover:bg-j2-neutral"
                          )}
                        />
                      }
                    >
                      <span
                        className={cn(
                          "text-[12px] font-bold",
                          isAdmin ? "text-admin" : "text-identity-accent"
                        )}
                      >
                        {accountInfo.initials}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 end-0 size-[9px] rounded-full border-2 border-surface bg-success"
                      />
                    </TooltipTrigger>
                    <TooltipContent side={isAr ? "left" : "right"}>
                      {`${accountInfo.name} · ${accountInfo.workspace}`}
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>
          </aside>
        )}

        <main
          data-testid="workspace-main-scroll"
          className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain ps-[28px] pe-[28px] py-[16px] max-md:px-[20px] max-sm:px-[16px]"
        >
          <div className="flex shrink-0 flex-col gap-[12px]">
            <WorkspaceBreadcrumbs mode={mode} isAr={isAr} />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
