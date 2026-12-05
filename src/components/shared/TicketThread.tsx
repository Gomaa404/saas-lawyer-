"use client";

import React from "react";
import { cn } from "cn";
import type { TicketMessageRecord } from "@/lib/demo-data";
import { formatTicketDate } from "@/lib/tickets";
import { ClockIcon } from "lucide-react";

export function TicketThread({
  messages,
  isAr,
  className,
  maxHeightClassName = "max-h-[320px]",
}: {
  messages: TicketMessageRecord[];
  isAr: boolean;
  className?: string;
  maxHeightClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-[10px] overflow-y-auto pe-[4px]",
        maxHeightClassName,
        className
      )}
    >
      {messages.map((message) => {
        if (message.authorRole === "system") {
          return (
            <div
              key={message.id}
              className="flex flex-wrap items-center justify-center gap-[6px] py-[2px] text-center text-[11px] font-semibold text-j2-muted"
            >
              <ClockIcon className="size-3" />
              <span>{isAr ? message.bodyAr : message.bodyEn}</span>
              <span>· {formatTicketDate(message.createdAt, isAr)}</span>
            </div>
          );
        }
        const isAdmin = message.authorRole === "admin";
        return (
          <div
            key={message.id}
            className={cn(
              "flex flex-col gap-[4px] rounded-[12px] px-[14px] py-[10px]",
              isAdmin
                ? "self-start border border-line bg-raised"
                : "self-end bg-firm-soft"
            )}
          >
            <div className="flex flex-wrap items-center gap-[6px]">
              <span className="text-[12px] font-bold text-ink">
                {isAr ? message.authorNameAr : message.authorNameEn}
              </span>
              <span className="text-[10px] font-semibold text-j2-muted">
                {isAdmin
                  ? isAr
                    ? "فريق الدعم"
                    : "Support team"
                  : isAr
                  ? "المكتب"
                  : "Firm"}
              </span>
              <span className="text-[10px] text-j2-muted">
                {formatTicketDate(message.createdAt, isAr)}
              </span>
            </div>
            <p className="whitespace-pre-wrap text-[13px] leading-[1.7] text-ink">
              {isAr ? message.bodyAr : message.bodyEn}
            </p>
          </div>
        );
      })}
    </div>
  );
}
