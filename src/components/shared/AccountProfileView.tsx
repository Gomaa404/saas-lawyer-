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
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import {
  ActivityIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  Building2Icon,
  CheckCircle2Icon,
  CreditCardIcon,
  MailIcon,
  PaletteIcon,
  SettingsIcon,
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
    mode: "onTouched",
    reValidateMode: "onChange",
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

  const shortcuts = isAdmin
    ? [
        {
          href: "/admin/permissions",
          icon: ShieldCheckIcon,
          labelAr: "صلاحيات فريق المنصة",
          labelEn: "Platform permissions",
        },
        {
          href: "/admin/plans",
          icon: CreditCardIcon,
          labelAr: "الباقات والتسعير العام",
          labelEn: "Plans & pricing",
        },
        {
          href: "/admin?tab=audit",
          icon: ActivityIcon,
          labelAr: "سجل النشاط والرقابة",
          labelEn: "Audit log",
        },
      ]
    : [
        {
          href: "/firm/permissions",
          icon: ShieldCheckIcon,
          labelAr: "الأدوار والصلاحيات",
          labelEn: "Roles & permissions",
        },
        {
          href: "/firm/branding",
          icon: PaletteIcon,
          labelAr: "هوية المكتب واللون",
          labelEn: "Firm identity & accent",
        },
        {
          href: "/firm/billing",
          icon: CreditCardIcon,
          labelAr: "الاشتراك والفوترة",
          labelEn: "Billing & subscription",
        },
        {
          href: "/firm/settings",
          icon: SettingsIcon,
          labelAr: "إعدادات المكتب",
          labelEn: "Workspace settings",
        },
      ];

  const ArrowEnd = isAr ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <WorkspaceShell mode={mode} useFirmBrandTitle={!isAdmin}>
      {/* Unified Cover & Overlapping Avatar Header (Only avatar overlaps cleanly) */}
      <section className="shrink-0 overflow-hidden rounded-[20px] border border-line bg-surface">
        <div
          className={
            isAdmin
              ? "h-[96px] w-full bg-gradient-to-l from-[#0b2925] via-[#0e443c] to-[#0b2925]"
              : "h-[96px] w-full bg-gradient-to-l from-[#092b26] via-[#0f5147] to-[#092b26]"
          }
        />

        <div className="relative z-10 px-[28px] pb-[22px] pt-[14px] max-sm:px-[18px]">
          <div className="flex flex-wrap items-center justify-between gap-[16px]">
            <div className="flex flex-wrap items-center gap-[16px]">
              <div className="relative -mt-[48px] shrink-0">
                <div
                  className={
                    isAdmin
                      ? "flex size-[78px] items-center justify-center rounded-full bg-admin text-[24px] font-bold text-on-admin ring-4 ring-surface shadow-md"
                      : "flex size-[78px] items-center justify-center rounded-full bg-identity-accent text-[24px] font-bold text-identity-on-accent ring-4 ring-surface shadow-md"
                  }
                >
                  {initials}
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 end-1 size-[14px] rounded-full border-2 border-surface bg-success"
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <h1 className="text-[24px] font-bold text-ink">
                    {defaultName}
                  </h1>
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
                  <span
                    className="inline-flex items-center gap-[5px] font-latin"
                    dir="ltr"
                  >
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

            <div className="flex flex-wrap items-center gap-[8px]">
              <span className="inline-flex items-center gap-[6px] rounded-full bg-raised px-[12px] py-[6px] text-[12px] font-bold text-ink">
                <UserCheckIcon
                  className={
                    isAdmin ? "size-3.5 text-admin" : "size-3.5 text-identity-accent"
                  }
                />
                <span>{isAr ? "جلسة نشطة ومؤمنة" : "Active secure session"}</span>
              </span>
              <Link href={isAdmin ? "/admin" : "/firm"}>
                <J2Button type="button">
                  {isAr ? "العودة للرئيسية" : "Back to home"}
                </J2Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Split Surface (Hairline Dividers, Zero Nested Boxes) */}
      <section className="grid shrink-0 grid-cols-1 overflow-hidden rounded-[20px] border border-line bg-surface lg:grid-cols-[1fr_320px] lg:divide-x lg:divide-line rtl:lg:divide-x-reverse">
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-[18px] p-[28px] max-sm:p-[20px]"
        >
          <div className="flex flex-col gap-[3px] border-b border-line pb-[14px]">
            <h2 className="text-[19px] font-bold text-ink">
              {isAr ? "البيانات الشخصية ومعلومات الدخول" : "Personal identity & sign-in"}
            </h2>
            <p className="text-[13px] text-j2-muted">
              {isAr
                ? "تظهر هذه البيانات في الشريط العلوي، بطاقة القائمة الجانبية، وسجلات الرقابة."
                : "Shown across the top navbar, sidebar badge, and workspace audit logs."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
            <J2FormField
              id="profile-name"
              label={isAr ? "الاسم الكامل" : "Full name"}
              error={errors.name?.message}
            >
              <J2Input
                id="profile-name"
                hasError={Boolean(errors.name)}
                placeholder={isAr ? "سارة الرشيد" : "Sarah Al-Rashid"}
                className="h-[42px] bg-canvas/60"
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
                className="h-[42px] bg-canvas/60"
                {...register("workEmail")}
              />
            </J2FormField>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-[10px] border-t border-line pt-[16px]">
            <span className="inline-flex items-center gap-[6px] text-[12px] text-j2-muted">
              <CheckCircle2Icon className="size-3.5 text-success" />
              {isAr
                ? "تُحفظ التعديلات مباشرة في جلستك الحالية."
                : "Updates apply immediately to your active session."}
            </span>
            <J2Button
              type="submit"
              j2Variant={isAdmin ? "admin" : "firm"}
              disabled={isSubmitting}
            >
              {isAr ? "حفظ التغييرات" : "Save changes"}
            </J2Button>
          </div>
        </form>

        {/* Clean Hairline Shortcuts Column */}
        <aside className="flex flex-col bg-raised/35 p-[24px]">
          <h3 className="text-[16px] font-bold text-ink">
            {isAr ? "اختصارات الحساب والإعدادات" : "Account shortcuts"}
          </h3>
          <p className="mt-1 text-[12.5px] text-j2-muted">
            {isAr
              ? "انتقل مباشرة لإدارة الصلاحيات أو الهوية والاشتراكات."
              : "Quick navigation to permissions, branding, and billing."}
          </p>

          <div className="mt-[14px] divide-y divide-line border-t border-line">
            {shortcuts.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between py-[12px] text-[13.5px] font-bold text-ink transition-colors hover:text-identity-accent"
                >
                  <span className="inline-flex items-center gap-[9px]">
                    <Icon
                      className={
                        isAdmin
                          ? "size-4 text-admin"
                          : "size-4 text-identity-accent"
                      }
                    />
                    <span>{isAr ? item.labelAr : item.labelEn}</span>
                  </span>
                  <ArrowEnd className="size-3.5 text-j2-muted" />
                </Link>
              );
            })}
          </div>
        </aside>
      </section>
    </WorkspaceShell>
  );
}
