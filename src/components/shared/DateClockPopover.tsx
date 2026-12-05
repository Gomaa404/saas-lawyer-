"use client";

import React, { useEffect, useState } from "react";
import { cn } from "cn";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CalendarDaysIcon,
  ChevronDownIcon,
  ClockIcon,
  Globe2Icon,
} from "lucide-react";

function toLatinDigits(str: string): string {
  return str.replace(/[٠-٩]/g, (d) =>
    String("٠١٢٣٤٥٦٧٨٩".indexOf(d))
  );
}

interface WorldClockSpec {
  id: string;
  code: string;
  timeZone: string;
  countryAr: string;
  countryEn: string;
  cityAr: string;
  cityEn: string;
}

const WORLD_CLOCKS: WorldClockSpec[] = [
  {
    id: "sa",
    code: "SA",
    timeZone: "Asia/Riyadh",
    countryAr: "السعودية",
    countryEn: "Saudi Arabia",
    cityAr: "الرياض",
    cityEn: "Riyadh",
  },
  {
    id: "eg",
    code: "EG",
    timeZone: "Africa/Cairo",
    countryAr: "مصر",
    countryEn: "Egypt",
    cityAr: "القاهرة",
    cityEn: "Cairo",
  },
  {
    id: "uk",
    code: "UK",
    timeZone: "Europe/London",
    countryAr: "إنجلترا",
    countryEn: "England (UK)",
    cityAr: "لندن",
    cityEn: "London",
  },
];

export function DateClockPopover({
  isAr,
  tone = "firm",
}: {
  isAr: boolean;
  tone?: "firm" | "admin";
}) {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date("2026-10-24T10:30:00Z"));
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMounted(true);
      setNow(new Date());
    });
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, []);

  const gregFull = mounted
    ? toLatinDigits(
        new Intl.DateTimeFormat(
          isAr ? "ar-EG-u-nu-latn" : "en-US",
          {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          }
        ).format(now)
      )
    : isAr
    ? "24 أكتوبر 2026"
    : "24 Oct 2026";

  const gregShort = mounted
    ? toLatinDigits(
        new Intl.DateTimeFormat(
          isAr ? "ar-EG-u-nu-latn" : "en-US",
          {
            day: "numeric",
            month: "short",
            year: "numeric",
          }
        ).format(now)
      )
    : isAr
    ? "24 أكتوبر 2026"
    : "24 Oct 2026";

  const hijriFull = mounted
    ? toLatinDigits(
        new Intl.DateTimeFormat(
          isAr
            ? "ar-SA-u-ca-islamic-umalqura-nu-latn"
            : "en-US-u-ca-islamic-umalqura",
          {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          }
        ).format(now)
      )
    : isAr
    ? "13 جمادى الأولى 1448"
    : "13 Jumada I 1448";

  const formatTimeInZone = (tz: string) => {
    if (!mounted) return "10:30:00";
    return toLatinDigits(
      new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now)
    );
  };

  const formatDayInZone = (tz: string) => {
    if (!mounted) return "—";
    return toLatinDigits(
      new Intl.DateTimeFormat(isAr ? "ar-EG-u-nu-latn" : "en-US", {
        timeZone: tz,
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(now)
    );
  };

  const riyadhCompactTime = mounted
    ? toLatinDigits(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Riyadh",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now)
      )
    : "13:30";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            data-testid="date-clock-trigger"
            aria-label={
              isAr
                ? "عرض التقويم الهجري والميلادي وتوقيت الدول"
                : "Open Hijri, Gregorian calendar & world clocks"
            }
            className="hidden cursor-pointer items-center gap-[7px] rounded-[10px] px-[8px] py-[5px] text-j2-muted transition-colors hover:bg-raised hover:text-ink sm:flex"
          />
        }
      >
        <CalendarDaysIcon className="size-[15px] shrink-0" />
        <span className="font-latin text-[13px] font-semibold leading-[19px]">
          {gregShort}
        </span>
        <span className="text-line">·</span>
        <span className="font-latin text-[12px] font-bold text-ink">
          {riyadhCompactTime}
        </span>
        <ChevronDownIcon className="size-3.5 opacity-70" />
      </PopoverTrigger>

      <PopoverContent
        align={isAr ? "start" : "end"}
        className="w-[356px] max-w-[calc(100vw-24px)] overflow-hidden rounded-[20px] border border-line bg-surface p-0 shadow-2xl"
      >
        {/* Header */}
        <div
          className={cn(
            "flex items-center justify-between border-b border-line px-[16px] py-[12px]",
            tone === "admin" ? "bg-admin-soft/45" : "bg-identity-tint/45"
          )}
        >
          <div className="flex items-center gap-[8px]">
            <div
              className={cn(
                "flex size-[30px] items-center justify-center rounded-[9px]",
                tone === "admin"
                  ? "bg-admin text-on-admin"
                  : "bg-identity-accent text-identity-on-accent"
              )}
            >
              <CalendarDaysIcon className="size-4" />
            </div>
            <div>
              <p className="text-[14px] font-bold text-ink">
                {isAr ? "التقويم والمواقيت" : "Calendar & World Clocks"}
              </p>
              <p className="text-[11px] text-j2-muted">
                {isAr
                  ? "التقويم الهجري والميلادي بتوقيت المكتب"
                  : "Hijri & Gregorian dates with live zones"}
              </p>
            </div>
          </div>
          <span className="size-[8px] animate-pulse rounded-full bg-success" />
        </div>

        <div className="flex flex-col gap-[12px] p-[14px]">
          {/* Gregorian & Hijri Dual Cards */}
          <div className="grid grid-cols-1 gap-[8px]">
            <div className="flex flex-col gap-[3px] rounded-[12px] border border-line bg-raised px-[12px] py-[10px]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-identity-accent">
                  {isAr ? "التقويم الهجري · أم القرى" : "Hijri · Umm al-Qura"}
                </span>
                <span className="font-latin rounded-[6px] bg-surface px-[6px] py-[1px] text-[10px] font-bold text-j2-muted border border-line">
                  AH
                </span>
              </div>
              <p className="font-latin text-[14px] font-bold text-ink">
                {hijriFull}
              </p>
            </div>

            <div className="flex flex-col gap-[3px] rounded-[12px] border border-line bg-raised px-[12px] py-[10px]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-j2-muted">
                  {isAr ? "التقويم الميلادي" : "Gregorian Calendar"}
                </span>
                <span className="font-latin rounded-[6px] bg-surface px-[6px] py-[1px] text-[10px] font-bold text-j2-muted border border-line">
                  AD
                </span>
              </div>
              <p className="font-latin text-[14px] font-bold text-ink">
                {gregFull}
              </p>
            </div>
          </div>

          {/* 3 Countries World Time */}
          <div className="flex flex-col gap-[6px] border-t border-line pt-[10px]">
            <div className="flex items-center gap-[6px] text-[11px] font-bold text-j2-muted">
              <Globe2Icon className="size-3.5" />
              <span>
                {isAr
                  ? "التوقيت المباشر (السعودية · مصر · إنجلترا)"
                  : "Live World Clocks (SA · EG · UK)"}
              </span>
            </div>

            <div className="flex flex-col gap-[6px]">
              {WORLD_CLOCKS.map((zone) => (
                <div
                  key={zone.id}
                  className="flex items-center justify-between gap-[10px] rounded-[11px] border border-line/70 bg-raised/70 px-[10px] py-[8px]"
                >
                  <div className="flex items-center gap-[8px]">
                    <span className="font-latin flex size-[28px] shrink-0 items-center justify-center rounded-[8px] border border-line bg-surface text-[11px] font-bold text-ink">
                      {zone.code}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[13px] font-bold leading-[17px] text-ink">
                        {isAr
                          ? `${zone.countryAr} · ${zone.cityAr}`
                          : `${zone.countryEn} · ${zone.cityEn}`}
                      </span>
                      <span className="font-latin text-[11px] text-j2-muted">
                        {formatDayInZone(zone.timeZone)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-[5px] rounded-[8px] bg-surface px-[8px] py-[4px] border border-line">
                    <ClockIcon className="size-3 text-identity-accent" />
                    <span
                      dir="ltr"
                      className="font-latin text-[12px] font-bold text-ink tabular-nums"
                    >
                      {formatTimeInZone(zone.timeZone)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
