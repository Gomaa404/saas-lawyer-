"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2PageHeader,
} from "@/components/shared/Jam3takPrimitives";
import { Switch } from "@/components/ui/switch";
import { J2Input } from "@/components/shared/FormField";
import { toast } from "sonner";

export default function FirmSettingsPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [city, setCity] = useState(state.firmProfile.city || (isAr ? "الرياض" : "Riyadh"));
  const [reminderHours, setReminderHours] = useState("24");
  const [enforce2fa, setEnforce2fa] = useState(true);
  const [hijriDefault, setHijriDefault] = useState(true);
  const [isolateLawyers, setIsolateLawyers] = useState(true);

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <J2PageHeader
        title={isAr ? "إعدادات المكتب" : "Firm workspace settings"}
        subtitle={
          isAr
            ? `التفضيلات التشغيلية، التنبيهات، وضوابط الأمان الخاصة بمكتب ${state.firmProfile.nameAr}.`
            : `Operational defaults, reminders, and security controls for ${state.firmProfile.nameEn}.`
        }
        action={
          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href="/firm/branding">
              <J2Button type="button">
                {isAr ? "هوية المكتب" : "Branding"}
              </J2Button>
            </Link>
            <Link href="/firm/permissions">
              <J2Button type="button">
                {isAr ? "الصلاحيات" : "Permissions"}
              </J2Button>
            </Link>
          </div>
        }
      />

      <section className="rounded-[18px] border border-line bg-surface p-[24px]">
        <div className="divide-y divide-line">
          <div className="flex flex-wrap items-center justify-between gap-[16px] pb-[18px]">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[15px] font-bold text-ink">
                {isAr ? "المدينة والمقر الرئيسي" : "Primary office city"}
              </span>
              <span className="text-[13px] text-j2-muted">
                {isAr
                  ? "يظهر في ترويسات التقارير والمواعيد القضائية."
                  : "Shown across reports and court calendar headers."}
              </span>
            </div>
            <J2Input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="max-w-[220px]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-[16px] py-[18px]">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[15px] font-bold text-ink">
                {isAr ? "تنبيه الجلسات المسبق (بالساعات)" : "Pre-hearing alert window (hours)"}
              </span>
              <span className="text-[13px] text-j2-muted">
                {isAr
                  ? "إرسال إشعار تلقائي للمحامي المسؤول قبل موعد الجلسة."
                  : "Automatically notify the assigned attorney prior to hearings."}
              </span>
            </div>
            <J2Input
              type="number"
              dir="ltr"
              value={reminderHours}
              onChange={(e) => setReminderHours(e.target.value)}
              className="max-w-[120px]"
            />
          </div>

          <div className="flex items-center justify-between gap-[16px] py-[18px]">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[15px] font-bold text-ink">
                {isAr ? "التحقق الثنائي عند دخول الإدارة" : "Enforce 2FA for firm admins"}
              </span>
              <span className="text-[13px] text-j2-muted">
                {isAr
                  ? "حماية إضافية عند تعديل الفوترة أو صلاحيات المحامين."
                  : "Extra protection when updating billing or permissions."}
              </span>
            </div>
            <Switch checked={enforce2fa} onCheckedChange={setEnforce2fa} />
          </div>

          <div className="flex items-center justify-between gap-[16px] py-[18px]">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[15px] font-bold text-ink">
                {isAr ? "عرض التقويم الهجري والميلادي معًا" : "Show Hijri & Gregorian dates"}
              </span>
              <span className="text-[13px] text-j2-muted">
                {isAr
                  ? "إظهار التاريخ الهجري بجانب الميلادي في الشريط العلوي."
                  : "Display Hijri calendar alongside Gregorian dates in topbar."}
              </span>
            </div>
            <Switch checked={hijriDefault} onCheckedChange={setHijriDefault} />
          </div>

          <div className="flex items-center justify-between gap-[16px] py-[18px]">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[15px] font-bold text-ink">
                {isAr ? "عزل مساحة كل محامٍ تلقائيًا" : "Isolate per-attorney caseloads"}
              </span>
              <span className="text-[13px] text-j2-muted">
                {isAr
                  ? "يرى كل محامٍ قضاياه وموكليه وجلساته فقط في صفحة المحامي."
                  : "Restrict each attorney space strictly to their own clients and cases."}
              </span>
            </div>
            <Switch checked={isolateLawyers} onCheckedChange={setIsolateLawyers} />
          </div>
        </div>

        <div className="mt-4 flex justify-end border-t border-line pt-[16px]">
          <J2Button
            type="button"
            j2Variant="firm"
            onClick={() =>
              toast.success(
                isAr
                  ? "تم حفظ إعدادات المكتب بنجاح"
                  : "Firm settings saved successfully"
              )
            }
          >
            {isAr ? "حفظ الإعدادات" : "Save settings"}
          </J2Button>
        </div>
      </section>
    </WorkspaceShell>
  );
}
