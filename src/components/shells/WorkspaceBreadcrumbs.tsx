"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HomeIcon,
} from "lucide-react";

interface Crumb {
  href: string;
  label: string;
}

const SEGMENT_LABELS: Record<string, { ar: string; en: string }> = {
  firm: { ar: "مساحة المكتب", en: "Firm" },
  admin: { ar: "إدارة المنصة", en: "Platform" },
  lawyer: { ar: "صفحة المحامي", en: "Lawyer space" },
  matters: { ar: "القضايا", en: "Matters" },
  hearings: { ar: "الجلسات", en: "Hearings" },
  documents: { ar: "المستندات", en: "Documents" },
  clients: { ar: "الموكلون", en: "Clients" },
  lawyers: { ar: "المحامون", en: "Lawyers" },
  staff: { ar: "الموظفون", en: "Staff" },
  members: { ar: "إدارة الأعضاء", en: "Members" },
  analytics: { ar: "الإحصائيات", en: "Analytics" },
  billing: { ar: "الاشتراك والفوترة", en: "Billing" },
  quote: { ar: "عرض مخصص", en: "Custom quote" },
  checkout: { ar: "الترقية والدفع", en: "Checkout" },
  confirmed: { ar: "تأكيد الاشتراك", en: "Confirmed" },
  permissions: { ar: "الأدوار والصلاحيات", en: "Permissions" },
  branding: { ar: "هوية المكتب", en: "Branding" },
  invoices: { ar: "الفواتير والتحصيل", en: "Invoices & billing" },
  tickets: { ar: "تذاكر الدعم", en: "Support tickets" },
  audit: { ar: "سجل النشاط والرقابة", en: "Audit log" },
  settings: { ar: "إعدادات المكتب", en: "Settings" },
  firms: { ar: "مكاتب المحاماة", en: "Law firms" },
  plans: { ar: "الباقات والتسعير", en: "Plans & pricing" },
  profile: { ar: "الملف الشخصي", en: "Profile" },
  edit: { ar: "تعديل السعر", en: "Edit price" },
  review: { ar: "مراجعة قبل النشر", en: "Review & publish" },
  reset: { ar: "إعادة تعيين المرور", en: "Password reset" },
  security: { ar: "أمان حسابي", en: "Security" },
  "access-denied": { ar: "حدود الوصول", en: "Access boundary" },
};

export function WorkspaceBreadcrumbs({
  mode,
  isAr,
}: {
  mode: "firm" | "admin" | "lawyer";
  isAr: boolean;
}) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const rootHref = `/${mode}`;
  const rootTitle = isAr
    ? SEGMENT_LABELS[mode]?.ar ?? "الرئيسية"
    : SEGMENT_LABELS[mode]?.en ?? "Home";

  const crumbs: Crumb[] = [{ href: rootHref, label: rootTitle }];

  if (segments.length <= 1) {
    crumbs.push({
      href: rootHref,
      label: isAr ? "الرئيسية" : "Home",
    });
  } else {
    let acc = "";
    segments.forEach((seg, idx) => {
      acc += `/${seg}`;
      if (idx === 0) return;

      const known = SEGMENT_LABELS[seg];
      if (known) {
        crumbs.push({
          href: acc,
          label: isAr ? known.ar : known.en,
        });
      } else {
        const prev = segments[idx - 1];
        const prefix =
          prev === "matters"
            ? isAr
              ? "ملف القضية"
              : "Matter"
            : prev === "lawyers"
            ? isAr
              ? "ملف المحامي"
              : "Attorney"
            : prev === "firms"
            ? isAr
              ? "المكتب"
              : "Firm"
            : prev === "clients"
            ? isAr
              ? "الموكل"
              : "Client"
            : "";

        crumbs.push({
          href: acc,
          label: prefix ? `${prefix} ${seg}` : seg,
        });
      }
    });
  }

  const parentCrumb =
    crumbs.length > 2 ? crumbs[crumbs.length - 2] : undefined;

  return (
    <div
      data-testid="workspace-breadcrumbs"
      className="flex flex-wrap items-center justify-between gap-[8px] border-b border-line pb-[10px]"
    >
      <nav
        aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}
        className="flex flex-wrap items-center gap-[5px] text-[12px]"
      >
        <Link
          href={rootHref}
          aria-label={rootTitle}
          className={cn(
            "flex size-[24px] items-center justify-center rounded-[7px] bg-raised text-j2-muted transition-colors hover:text-ink"
          )}
        >
          <HomeIcon className="size-3.5" />
        </Link>

        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <React.Fragment key={`${crumb.href}-${idx}`}>
              {isAr ? (
                <ChevronLeftIcon className="size-3.5 shrink-0 text-j2-muted/70" />
              ) : (
                <ChevronRightIcon className="size-3.5 shrink-0 text-j2-muted/70" />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn(
                    "rounded-[8px] px-[8px] py-[3px] font-bold",
                    mode === "admin"
                      ? "bg-admin-soft text-admin"
                      : "bg-identity-tint text-identity-accent"
                  )}
                >
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="rounded-[7px] px-[6px] py-[2px] font-semibold text-j2-muted transition-colors hover:bg-raised hover:text-ink"
                >
                  {crumb.label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {parentCrumb && (
        <Link
          href={parentCrumb.href}
          className="inline-flex items-center gap-[5px] rounded-[9px] border border-line bg-surface px-[10px] py-[4px] text-[12px] font-bold text-j2-muted transition-colors hover:bg-raised hover:text-ink"
        >
          {isAr ? (
            <ArrowRightIcon className="size-3.5" />
          ) : (
            <ArrowLeftIcon className="size-3.5" />
          )}
          <span>
            {isAr
              ? `رجوع إلى ${parentCrumb.label}`
              : `Back to ${parentCrumb.label}`}
          </span>
        </Link>
      )}
    </div>
  );
}
