"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { ADMIN_PAGE_TABS } from "@/lib/admin-tabs";

export function AdminSubnavTabsStrip({ isAr }: { isAr: boolean }) {
  const pathname = usePathname();

  return (
    <div
      data-testid="admin-subnav-tabs"
      className="flex items-center gap-[6px] overflow-x-auto rounded-[14px] border border-line bg-surface p-[6px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {ADMIN_PAGE_TABS.map((tab) => {
        const IconComp = tab.icon;
        const href =
          tab.dedicatedHref ??
          (tab.id === "overview" ? "/admin" : `/admin?tab=${tab.id}`);
        const isActive =
          Boolean(tab.dedicatedHref) &&
          (pathname === tab.dedicatedHref ||
            pathname.startsWith(`${tab.dedicatedHref}/`));

        return (
          <Link
            key={tab.id}
            href={href}
            prefetch={false}
            className={cn(
              "inline-flex h-[34px] shrink-0 items-center gap-[6px] rounded-[10px] px-[11px] text-[12px] font-bold whitespace-nowrap transition-colors",
              isActive
                ? "bg-admin text-on-admin shadow-2xs"
                : "bg-raised/70 text-j2-muted hover:bg-raised hover:text-ink"
            )}
          >
            <IconComp className="size-3.5 shrink-0" />
            <span>{isAr ? tab.labelAr : tab.labelEn}</span>
          </Link>
        );
      })}
    </div>
  );
}
