"use client";

import React from "react";
import Link from "next/link";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  EyeIcon,
  PencilIcon,
  Trash2Icon,
} from "lucide-react";

export interface J2RowActionsProps {
  isAr: boolean;
  itemLabel: string;
  onPreview?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  deleteDisabled?: boolean;
  deleteTooltip?: string;
  href?: string;
  hrefTooltip?: string;
  /** Optional active/inactive or status toggle switch right inside Actions */
  activeToggle?: {
    checked: boolean;
    onChange: () => void;
    tooltip: string;
    ariaLabel: string;
    disabled?: boolean;
  };
}

/**
 * Unified "Actions" cell across workspace tables:
 * optional status switch, preview, edit, delete, and optional detail link.
 */
export function J2RowActions({
  isAr,
  itemLabel,
  onPreview,
  onEdit,
  onDelete,
  deleteDisabled = false,
  deleteTooltip,
  href,
  hrefTooltip,
  activeToggle,
}: J2RowActionsProps) {
  return (
    <div className="flex items-center gap-[4px]">
      {activeToggle && (
        <Tooltip>
          <TooltipTrigger
            render={<span className="inline-flex items-center px-[2px]" />}
          >
            <Switch
              size="sm"
              checked={activeToggle.checked}
              disabled={activeToggle.disabled}
              onCheckedChange={() => activeToggle.onChange()}
              aria-label={activeToggle.ariaLabel}
            />
          </TooltipTrigger>
          <TooltipContent>{activeToggle.tooltip}</TooltipContent>
        </Tooltip>
      )}

      {onPreview && (
        <Tooltip>
          <TooltipTrigger
            render={
              <button
                type="button"
                aria-label={
                  isAr ? `معاينة ${itemLabel}` : `Preview ${itemLabel}`
                }
                onClick={onPreview}
                className="flex size-[32px] cursor-pointer items-center justify-center rounded-[9px] border border-line bg-surface text-identity-accent transition-colors hover:bg-identity-tint"
              />
            }
          >
            <EyeIcon className="size-4" />
          </TooltipTrigger>
          <TooltipContent>{isAr ? "معاينة" : "Preview"}</TooltipContent>
        </Tooltip>
      )}

      {onEdit && (
        <Tooltip>
          <TooltipTrigger
            render={
              <button
                type="button"
                aria-label={isAr ? `تعديل ${itemLabel}` : `Edit ${itemLabel}`}
                onClick={onEdit}
                className="flex size-[32px] cursor-pointer items-center justify-center rounded-[9px] border border-line bg-surface text-ink transition-colors hover:bg-raised"
              />
            }
          >
            <PencilIcon className="size-4" />
          </TooltipTrigger>
          <TooltipContent>{isAr ? "تعديل" : "Edit"}</TooltipContent>
        </Tooltip>
      )}

      {onDelete && (
        <Tooltip>
          <TooltipTrigger
            render={
              <button
                type="button"
                disabled={deleteDisabled}
                aria-label={isAr ? `حذف ${itemLabel}` : `Delete ${itemLabel}`}
                onClick={onDelete}
                className="flex size-[32px] cursor-pointer items-center justify-center rounded-[9px] border border-line bg-surface text-critical transition-colors hover:bg-critical-soft disabled:cursor-not-allowed disabled:opacity-40"
              />
            }
          >
            <Trash2Icon className="size-4" />
          </TooltipTrigger>
          <TooltipContent>
            {deleteTooltip ?? (isAr ? "حذف" : "Delete")}
          </TooltipContent>
        </Tooltip>
      )}

      {href && (
        <Tooltip>
          <TooltipTrigger
            render={
              <Link
                href={href}
                aria-label={
                  hrefTooltip ??
                  (isAr ? `فتح ${itemLabel}` : `Open ${itemLabel}`)
                }
                className="flex size-[32px] items-center justify-center rounded-[9px] border border-line bg-surface text-ink transition-colors hover:bg-raised"
              />
            }
          >
            {isAr ? (
              <ArrowLeftIcon className="size-4" />
            ) : (
              <ArrowRightIcon className="size-4" />
            )}
          </TooltipTrigger>
          <TooltipContent>
            {hrefTooltip ?? (isAr ? "فتح الصفحة" : "Open page")}
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}

/**
 * Reusable key-value info tile inside record preview dialogs.
 */
export function J2PreviewField({
  label,
  value,
  dir,
  className,
}: {
  label: string;
  value: React.ReactNode;
  dir?: "ltr" | "rtl";
  className?: string;
}) {
  return (
    <div
      className={
        className ??
        "flex flex-col gap-[4px] rounded-[12px] border border-line/70 bg-raised px-[14px] py-[10px]"
      }
    >
      <span className="text-[11px] font-bold text-j2-muted">{label}</span>
      <div
        dir={dir}
        className={
          dir === "ltr"
            ? "font-latin w-fit text-[14px] font-bold text-ink"
            : "text-[14px] font-bold text-ink"
        }
      >
        {value}
      </div>
    </div>
  );
}
