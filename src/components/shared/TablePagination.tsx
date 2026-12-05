"use client";

import React from "react";
import { cn } from "cn";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";

export const DEFAULT_PAGE_SIZE_OPTIONS = [5, 10, 15] as const;

export interface J2TablePaginationProps {
  isAr: boolean;
  totalItems: number;
  pageIndex: number;
  pageSize: number;
  onPageIndexChange: (nextIndex: number) => void;
  onPageSizeChange: (nextSize: number) => void;
  pageSizeOptions?: readonly number[];
}

/**
 * Shared table pagination bar:
 * - Start: record range (e.g., 1–5 of 16)
 * - Center (mathematically centered on desktop): prev/next, page numbers, and current page indicator
 * - End: rows per page selector
 */
export function J2TablePagination({
  isAr,
  totalItems,
  pageIndex,
  pageSize,
  onPageIndexChange,
  onPageSizeChange,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
}: J2TablePaginationProps) {
  if (totalItems <= 0) return null;

  const pageCount = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePageIndex = Math.min(pageIndex, pageCount - 1);
  const currentPage = safePageIndex + 1;
  const startRecord = safePageIndex * pageSize + 1;
  const endRecord = Math.min(totalItems, (safePageIndex + 1) * pageSize);

  // Build visible page indices (show all when <= 7, otherwise compact window)
  const visiblePages: Array<number | "ellipsis-start" | "ellipsis-end"> = [];
  if (pageCount <= 7) {
    for (let i = 0; i < pageCount; i += 1) visiblePages.push(i);
  } else {
    visiblePages.push(0);
    if (safePageIndex > 2) visiblePages.push("ellipsis-start");
    const start = Math.max(1, safePageIndex - 1);
    const end = Math.min(pageCount - 2, safePageIndex + 1);
    for (let i = start; i <= end; i += 1) visiblePages.push(i);
    if (safePageIndex < pageCount - 3) visiblePages.push("ellipsis-end");
    visiblePages.push(pageCount - 1);
  }

  return (
    <div
      data-testid="table-pagination"
      className="flex flex-col items-center gap-[8px] rounded-[12px] border border-line bg-surface px-[12px] py-[8px] md:grid md:grid-cols-[1fr_auto_1fr]"
    >
      {/* Start: Records summary */}
      <span className="whitespace-nowrap text-[12px] font-bold text-j2-muted md:justify-self-start">
        {isAr
          ? `${startRecord}–${endRecord} من ${totalItems}`
          : `${startRecord}–${endRecord} of ${totalItems}`}
      </span>

      {/* Dead Center: Page navigation + explicit current page indicator */}
      <div className="flex flex-wrap items-center justify-center gap-[6px] md:justify-self-center">
        <div className="flex items-center gap-[3px]">
          <button
            type="button"
            data-testid="pagination-prev-2"
            disabled={safePageIndex <= 0}
            onClick={() => onPageIndexChange(Math.max(0, safePageIndex - 2))}
            aria-label={isAr ? "الرجوع صفحتين" : "Back 2 pages"}
            title={isAr ? "الرجوع صفحتين" : "Back 2 pages"}
            className="flex size-[30px] cursor-pointer items-center justify-center rounded-[8px] border border-line bg-surface text-ink transition-colors hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isAr ? (
              <ChevronsRightIcon className="size-4" />
            ) : (
              <ChevronsLeftIcon className="size-4" />
            )}
          </button>

          <button
            type="button"
            data-testid="pagination-prev-1"
            disabled={safePageIndex <= 0}
            onClick={() => onPageIndexChange(Math.max(0, safePageIndex - 1))}
            aria-label={isAr ? "الصفحة السابقة" : "Previous page"}
            title={isAr ? "الصفحة السابقة" : "Previous page"}
            className="flex size-[30px] cursor-pointer items-center justify-center rounded-[8px] border border-line bg-surface text-ink transition-colors hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isAr ? (
              <ChevronRightIcon className="size-4" />
            ) : (
              <ChevronLeftIcon className="size-4" />
            )}
          </button>

          {visiblePages.map((item) => {
            if (item === "ellipsis-start" || item === "ellipsis-end") {
              return (
                <span
                  key={item}
                  className="px-[4px] text-[12px] font-bold text-j2-muted"
                >
                  …
                </span>
              );
            }
            const isActive = item === safePageIndex;
            return (
              <button
                key={item}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onPageIndexChange(item)}
                className={cn(
                  "font-latin flex size-[30px] cursor-pointer items-center justify-center rounded-[8px] text-[12px] font-bold transition-colors",
                  isActive
                    ? "bg-identity-tint text-identity-accent"
                    : "bg-surface text-ink hover:bg-raised"
                )}
              >
                {item + 1}
              </button>
            );
          })}

          <button
            type="button"
            data-testid="pagination-next-1"
            disabled={safePageIndex >= pageCount - 1}
            onClick={() =>
              onPageIndexChange(Math.min(pageCount - 1, safePageIndex + 1))
            }
            aria-label={isAr ? "الصفحة التالية" : "Next page"}
            title={isAr ? "الصفحة التالية" : "Next page"}
            className="flex size-[30px] cursor-pointer items-center justify-center rounded-[8px] border border-line bg-surface text-ink transition-colors hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isAr ? (
              <ChevronLeftIcon className="size-4" />
            ) : (
              <ChevronRightIcon className="size-4" />
            )}
          </button>

          <button
            type="button"
            data-testid="pagination-next-2"
            disabled={safePageIndex >= pageCount - 1}
            onClick={() =>
              onPageIndexChange(Math.min(pageCount - 1, safePageIndex + 2))
            }
            aria-label={isAr ? "التقدم صفحتين" : "Forward 2 pages"}
            title={isAr ? "التقدم صفحتين" : "Forward 2 pages"}
            className="flex size-[30px] cursor-pointer items-center justify-center rounded-[8px] border border-line bg-surface text-ink transition-colors hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isAr ? (
              <ChevronsLeftIcon className="size-4" />
            ) : (
              <ChevronsRightIcon className="size-4" />
            )}
          </button>
        </div>

        <span
          data-testid="pagination-page-indicator"
          className="whitespace-nowrap rounded-[99px] border border-line bg-raised px-[9px] py-[3px] text-[11px] font-bold text-ink"
        >
          {isAr
            ? `صفحة ${currentPage} من ${pageCount}`
            : `Page ${currentPage} of ${pageCount}`}
        </span>
      </div>

      {/* End: Rows per page selector */}
      <div className="flex items-center gap-[6px] md:justify-self-end">
        <span className="whitespace-nowrap text-[12px] font-bold text-j2-muted">
          {isAr ? "عدد الصفوف:" : "Rows:"}
        </span>
        <Select
          value={String(pageSize)}
          onValueChange={(val) => {
            const nextSize = Number(val);
            if (!Number.isNaN(nextSize) && nextSize > 0) {
              onPageSizeChange(nextSize);
            }
          }}
        >
          <SelectTrigger
            aria-label={isAr ? "عدد الصفوف في الصفحة" : "Rows per page"}
            className="h-[32px] w-[104px] rounded-[9px] border border-line bg-raised px-[8px] text-[12px] font-bold text-ink"
          >
            <SelectValue>
              {isAr ? `${pageSize} لكل صفحة` : `${pageSize} per page`}
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="rounded-[12px] border border-line bg-surface">
            {pageSizeOptions.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {isAr ? `${size} لكل صفحة` : `${size} per page`}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
