"use client";

import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppStore } from "@/lib/store";
import { createAccountSetupSchema } from "@/lib/schemas";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2PageHeader,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import {
  Building2Icon,
  CheckCircle2Icon,
  CreditCardIcon,
  MailIcon,
  PaletteIcon,
  ShieldCheckIcon,
  UserCheckIcon,
} from "lucide-react";
import { toast } from "sonner";

type AccountValues = z.infer<ReturnType<typeof createAccountSetupSchema>>;

export function AccountProfileView({ mode }: { mode: "firm" | "admin" }) {
  const { state, updateOnboardingAccount } = useAppStore();
  const isAr = state.locale === "ar";
  const isAdmin = mode === "admin";

  const schema = useMemo(
    () => createAccountSetupSchema(state.locale),
    [state.locale]
  );

  const defaultName = isAdmin
    ? state.ownerName && state.ownerName !== "سارة الرشيد"
      ? state.ownerName
      : isAr
      ? "عمر حسن"
      : "Omar Hassan"
    : state.ownerName || (isAr ? "سارة الرشيد" : "Sarah Al-Rashid");

  const defaultEmail = isAdmin
    ? "admin@qadayana.sa"
    : state.signedInEmail || "owner@example.com";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AccountValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: defaultName,
      workEmail: defaultEmail,
    },
  });

  useEffect(() => {
    reset({
      name: defaultName,
      workEmail: defaultEmail,
    });
  }, [defaultName, defaultEmail, reset]);

  const initials = useMemo(() => {
    const parts = defaultName.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
    }
    return defaultName.slice(0, 2).toUpperCase() || "JR";
  }, [defaultName]);

  const onSubmit = (values: AccountValues) => {
    updateOnboardingAccount(values.name.trim(), values.workEmail.trim());
    toast.success(
      isAr
        ? "تم تحديث بيانات الملف الشخصي بنجاح"
        : "Personal profile updated successfully"
    );
  };

  return (
    <WorkspaceShell mode={mode} useFirmBrandTitle={!isAdmin}>
      <J2PageHeader
        title={isAr ? "الملف الشخصي" : "Personal profile"}
        subtitle={
          isAr
            ? "إدارة بيانات الحساب الشخصية ومعلومات الدخول المرتبطة بالمساحة."
            : "Manage your personal account identity and workspace access details."
        }
        action={
          <Link href={isAdmin ? "/admin" : "/firm"}>
            <J2Button type="button">
              {isAr ? "العودة للرئيسية" : "Back to home"}
            </J2Button>
          </Link>
        }
      />

      {/* Top Identity Overview Card */}
      <div className="flex flex-wrap items-center justify-between gap-[16px] rounded-[16px] border border-line bg-surface px-[22px] py-[18px]">
        <div className="flex min-w-0 items-center gap-[14px]">
          <div className="relative shrink-0">
            <div
              className={
                isAdmin
                  ? "flex size-[56px] items-center justify-center rounded-full bg-admin text-[18px] font-bold text-on-admin"
                  : "flex size-[56px] items-center justify-center rounded-full bg-identity-accent text-[18px] font-bold text-identity-on-accent"
              }
            >
              {initials}
            </div>
            <span
              aria-hidden="true"
              className="absolute bottom-0 end-0 size-[13px] rounded-full border-2 border-surface bg-success"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-[3px]">
            <div className="flex flex-wrap items-center gap-[8px]">
              <h2 className="truncate text-[20px] font-bold text-ink">
                {defaultName}
              </h2>
              <J2Status tone="positive">
                {isAdmin
                  ? isAr
                    ? "مشرف المنصة"
                    : "Platform Admin"
                  : isAr
                  ? "مالك المكتب"
                  : "Firm Owner"}
              </J2Status>
            </div>
            <div className="flex flex-wrap items-center gap-[14px] text-[13px] text-j2-muted">
              <span className="inline-flex items-center gap-[5px] font-latin" dir="ltr">
                <MailIcon className="size-3.5 shrink-0" />
                {defaultEmail}
              </span>
              <span className="inline-flex items-center gap-[5px]">
                <Building2Icon className="size-3.5 shrink-0" />
                {isAdmin
                  ? isAr
                    ? "منصة قضايانا"
                    : "Qadayana Platform"
                  : isAr
                  ? state.firmProfile.nameAr
                  : state.firmProfile.nameEn}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-[8px] rounded-[12px] bg-raised px-[14px] py-[10px]">
          <UserCheckIcon
            className={
              isAdmin ? "size-4 text-admin" : "size-4 text-identity-accent"
            }
          />
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-j2-muted">
              {isAr ? "حالة الجلسة" : "Session status"}
            </span>
            <span className="text-[13px] font-bold text-ink">
              {isAr ? "متصل الآن · مفعّل" : "Online · Verified"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-[14px] lg:grid-cols-[1fr_340px]">
        {/* Editable Account Form */}
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-[16px] rounded-[16px] border border-line bg-surface p-[24px]"
        >
          <div className="flex flex-col gap-[3px]">
            <h2 className="text-[19px] font-bold text-ink">
              {isAr ? "تحديث البيانات الشخصية" : "Update personal details"}
            </h2>
            <p className="text-[13px] text-j2-muted">
              {isAr
                ? "تظهر هذه البيانات في الشريط العلوي والسايد بار وسجلات الصلاحيات."
                : "These details appear in the navbar, sidebar card, and permission logs."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
            <J2FormField
              id="profile-name"
              label={isAr ? "الاسم الكامل" : "Full name"}
              error={errors.name?.message}
            >
              <J2Input
                id="profile-name"
                hasError={Boolean(errors.name)}
                placeholder={isAr ? "سارة الرشيد" : "Sarah Al-Rashid"}
                {...register("name")}
              />
            </J2FormField>

            <J2FormField
              id="profile-email"
              label={isAr ? "البريد الإلكتروني المهني" : "Work email"}
              error={errors.workEmail?.message}
            >
              <J2Input
                id="profile-email"
                type="email"
                dir="ltr"
                hasError={Boolean(errors.workEmail)}
                placeholder="owner@example.com"
                {...register("workEmail")}
              />
            </J2FormField>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-[10px] border-t border-line pt-[14px]">
            <span className="inline-flex items-center gap-[6px] text-[12px] text-j2-muted">
              <CheckCircle2Icon className="size-3.5 text-success" />
              {isAr
                ? "تُحفظ التعديلات مباشرة في الجلسة الحالية."
                : "Changes save immediately in your active session."}
            </span>
            <J2Button
              type="submit"
              j2Variant={isAdmin ? "admin" : "firm"}
              disabled={isSubmitting}
            >
              {isAr ? "حفظ الملف الشخصي" : "Save profile"}
            </J2Button>
          </div>
        </form>

        {/* Quick Workspace Shortcuts */}
        <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
          <h3 className="text-[17px] font-bold text-ink">
            {isAr ? "إعدادات مرتبطة بالحساب" : "Account shortcuts"}
          </h3>
          <p className="text-[13px] text-j2-muted">
            {isAr
              ? "انتقل مباشرة إلى إعدادات الصلاحيات أو الهوية والاشتراك."
              : "Jump straight to role permissions, branding, or billing settings."}
          </p>

          <div className="mt-1 flex flex-col gap-[6px]">
            {isAdmin ? (
              <>
                <Link
                  href="/admin/permissions"
                  className="flex items-center justify-between rounded-[12px] bg-raised px-[14px] py-[10px] text-[13px] font-bold text-ink transition-colors hover:bg-j2-neutral"
                >
                  <span className="inline-flex items-center gap-[8px]">
                    <ShieldCheckIcon className="size-4 text-admin" />
                    {isAr ? "صلاحيات فريق المنصة" : "Platform team permissions"}
                  </span>
                </Link>
                <Link
                  href="/admin/plans"
                  className="flex items-center justify-between rounded-[12px] bg-raised px-[14px] py-[10px] text-[13px] font-bold text-ink transition-colors hover:bg-j2-neutral"
                >
                  <span className="inline-flex items-center gap-[8px]">
                    <CreditCardIcon className="size-4 text-admin" />
                    {isAr ? "الباقات والتسعير العام" : "Plans & public pricing"}
                  </span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/firm/permissions"
                  className="flex items-center justify-between rounded-[12px] bg-raised px-[14px] py-[10px] text-[13px] font-bold text-ink transition-colors hover:bg-j2-neutral"
                >
                  <span className="inline-flex items-center gap-[8px]">
                    <ShieldCheckIcon className="size-4 text-identity-accent" />
                    {isAr ? "الأدوار والصلاحيات" : "Roles & permissions"}
                  </span>
                </Link>
                <Link
                  href="/firm/branding"
                  className="flex items-center justify-between rounded-[12px] bg-raised px-[14px] py-[10px] text-[13px] font-bold text-ink transition-colors hover:bg-j2-neutral"
                >
                  <span className="inline-flex items-center gap-[8px]">
                    <PaletteIcon className="size-4 text-identity-accent" />
                    {isAr ? "هوية المكتب واللون" : "Firm identity & accent"}
                  </span>
                </Link>
                <Link
                  href="/firm/billing"
                  className="flex items-center justify-between rounded-[12px] bg-raised px-[14px] py-[10px] text-[13px] font-bold text-ink transition-colors hover:bg-j2-neutral"
                >
                  <span className="inline-flex items-center gap-[8px]">
                    <CreditCardIcon className="size-4 text-identity-accent" />
                    {isAr ? "الاشتراك والفوترة" : "Billing & subscription"}
                  </span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </WorkspaceShell>
  );
}
