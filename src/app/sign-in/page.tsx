"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppStore, UserRole } from "@/lib/store";
import { createSignInSchema } from "@/lib/schemas";
import { J2BrandMark, J2Button } from "@/components/shared/Jam3takPrimitives";
import { J2JusticeLoader } from "@/components/shared/JusticeLoader";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import {
  Building2Icon,
  GlobeIcon,
  MoonIcon,
  ShieldCheckIcon,
  SunIcon,
} from "lucide-react";
import { toast } from "sonner";

type SignInValues = {
  email: string;
  password: string;
};

type SignInRole = Extract<UserRole, "firm" | "admin">;

const emptySubscribe = () => () => {};

export default function SignInPage() {
  const { state, setRole, toggleLocale } = useAppStore();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isAr = state.locale === "ar";
  const isDark = mounted && resolvedTheme === "dark";

  const [loadingRole, setLoadingRole] = useState<SignInRole | null>(null);

  const schema = createSignInSchema(state.locale);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(schema),
    defaultValues: {
      email: "owner@example.com",
      password: "demo-password-123",
    },
  });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const enterWorkspaceLoading = (role: SignInRole, email: string) => {
    setRole(role, email);
    setLoadingRole(role);
  };

  useEffect(() => {
    if (!loadingRole) return;
    const target = loadingRole === "admin" ? "/admin" : "/firm";
    const timer = setTimeout(() => {
      router.push(target);
    }, 900);
    return () => clearTimeout(timer);
  }, [loadingRole, router]);

  const onSubmit = async (values: SignInValues) => {
    try {
      const res = await fetch("/api/auth/sign-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale: state.locale }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        toast.error(
          isAr
            ? "تحقق من صحة البريد الإلكتروني وكلمة المرور"
            : "Please verify your email and password"
        );
        return;
      }
      const nextRole: SignInRole = json.role === "admin" ? "admin" : "firm";
      enterWorkspaceLoading(nextRole, values.email);
    } catch {
      toast.error(isAr ? "حدث خطأ غير متوقع" : "Unexpected error occurred");
    }
  };

  if (loadingRole) {
    const isAdminLoading = loadingRole === "admin";
    return (
      <J2JusticeLoader
        tone={isAdminLoading ? "admin" : "firm"}
        title={
          isAr
            ? "بنجهّز مساحتك القانونية"
            : "Preparing your legal workspace"
        }
        subtitle={
          isAr
            ? "جارٍ التحقق من الصلاحيات وضبط المكتب..."
            : "Verifying permissions and balancing workspace records..."
        }
        action={
          <J2Button type="button" onClick={() => setLoadingRole(null)}>
            {isAr ? "رجوع للدخول" : "Back to sign-in"}
          </J2Button>
        }
      />
    );
  }

  return (
    <main className="grid min-h-dvh grid-cols-1 bg-surface lg:grid-cols-[1.05fr_1fr]">
      {/* Architectural Legal Visual Half (full-bleed bespoke photo, zero boxy cards) */}
      <section className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#08221e] px-[48px] py-[40px] text-white max-sm:px-[24px] max-sm:py-[28px]">
        {/* Bespoke Legal Office Photograph */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/auth-showcase.jpg"
          alt={
            isAr
              ? "قاعة مكتب محاماة تنفيذية مطلة على الرياض"
              : "Executive Riyadh law firm architectural interior"
          }
          className="pointer-events-none absolute inset-0 size-full object-cover object-center"
        />
        {/* Clean Editorial Emerald Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061c18]/92 via-[#07211c]/45 to-[#061c18]/75"
        />

        {/* Brand Mark Signature */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="inline-flex w-fit items-center gap-[10px]">
            <J2BrandMark tone="admin" size="sm" />
            <span className="text-[20px] font-bold leading-[28px] text-white">
              {isAr ? "قضايانا" : "Qadayana"}
            </span>
          </Link>
        </div>

        {/* Bottom Editorial Statement (Open typography directly on photo, zero boxes) */}
        <div className="relative z-10 mt-auto flex max-w-[460px] flex-col gap-[12px] pt-[64px]">
          <p
            dir="ltr"
            className="font-latin text-start text-[11px] font-bold tracking-[0.14em] text-[#72dec8]"
          >
            QADAYANA &nbsp;·&nbsp; LEGAL WORKSPACE
          </p>
          <h1 className="text-[38px] font-bold leading-[1.32] text-white max-xl:text-[32px] max-sm:text-[26px]">
            {isAr
              ? "من أول قضية، حتى آخر جلسة."
              : "From first filing to final judgment."}
          </h1>
          <p className="text-[14.5px] leading-[1.7] text-[#cbe5df]/90">
            {isAr
              ? "نظام موحّد لمكاتب المحاماة وإدارة المنصة لإدارة القضايا، الجلسات، المستندات، فريق المحامين، والموكلين بدقة."
              : "Unified platform for law firms and administration covering matters, hearings, documents, lawyers, and client directories."}
          </p>
        </div>
      </section>

      {/* Open Editorial Form Half (No outer box, no nested footer rectangle) */}
      <section className="flex flex-col justify-between bg-surface px-[48px] py-[36px] max-sm:px-[20px] max-sm:py-[24px]">
        {/* Top Discrete Utilities Directly in Corner */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-[13px] font-bold text-j2-muted transition-colors hover:text-ink"
          >
            {isAr ? "← العودة للموقع الرئيسي" : "← Back to main site"}
          </Link>
          <div className="flex items-center gap-[4px]">
            <button
              type="button"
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
              className="flex size-[34px] cursor-pointer items-center justify-center rounded-full text-j2-muted transition-colors hover:bg-raised hover:text-ink"
            >
              {isDark ? (
                <SunIcon className="size-[17px]" />
              ) : (
                <MoonIcon className="size-[17px]" />
              )}
            </button>
            <button
              type="button"
              aria-label={
                isAr ? "Switch language to English" : "تغيير اللغة إلى العربية"
              }
              onClick={toggleLocale}
              className="flex size-[34px] cursor-pointer items-center justify-center rounded-full text-j2-muted transition-colors hover:bg-raised hover:text-ink"
            >
              <GlobeIcon className="size-[17px]" />
            </button>
          </div>
        </div>

        {/* Centered Open Sign-In Form */}
        <div className="mx-auto my-auto flex w-full max-w-[388px] flex-col gap-[22px] py-[28px]">
          <div className="flex flex-col gap-[6px]">
            <h2 className="text-[30px] font-bold leading-[1.3] tracking-tight text-ink">
              {isAr ? "تسجيل الدخول" : "Sign in"}
            </h2>
            <p className="text-[14px] leading-[21px] text-j2-muted">
              {isAr
                ? "مخصص لحسابات مكاتب المحاماة وإدارة المنصة فقط."
                : "Exclusively for law firm owners and platform admins."}
            </p>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-[16px]"
          >
            <J2FormField
              id="signin-email"
              label={isAr ? "البريد الإلكتروني" : "Email address"}
              error={errors.email?.message}
            >
              <J2Input
                id="signin-email"
                type="email"
                dir="ltr"
                placeholder="owner@example.com"
                hasError={Boolean(errors.email)}
                className="h-[44px] rounded-[10px] bg-canvas/60"
                {...register("email")}
              />
            </J2FormField>

            <J2FormField
              id="signin-password"
              label={isAr ? "كلمة المرور" : "Password"}
              error={errors.password?.message}
            >
              <J2Input
                id="signin-password"
                type="password"
                dir="ltr"
                placeholder="••••••••••"
                hasError={Boolean(errors.password)}
                className="h-[44px] rounded-[10px] bg-canvas/60"
                {...register("password")}
              />
            </J2FormField>

            <div className="flex items-center justify-between gap-[10px] pt-1">
              <J2Button
                type="submit"
                j2Variant="firm"
                disabled={isSubmitting}
                className="h-[44px] flex-1 justify-center rounded-[10px]"
              >
                {isSubmitting
                  ? isAr
                    ? "جارٍ التحقق..."
                    : "Signing in..."
                  : isAr
                  ? "تسجيل الدخول"
                  : "Sign in"}
              </J2Button>

              <Link
                href="/recovery"
                className="shrink-0 text-[13px] font-bold text-j2-muted transition-colors hover:text-ink"
              >
                {isAr ? "نسيت كلمة المرور؟" : "Forgot password?"}
              </Link>
            </div>
          </form>

          {/* Clean Hairline Divider + Direct Demo Role Entry (Firm & Admin Only) */}
          <div className="flex items-center gap-[12px]">
            <span className="h-px flex-1 bg-line" />
            <span className="text-[12px] font-bold text-j2-muted">
              {isAr ? "أو دخول تجريبي مباشر" : "Or instant demo entry"}
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <div className="grid grid-cols-2 gap-[10px]">
            <button
              type="button"
              onClick={() =>
                enterWorkspaceLoading("firm", "owner@example.com")
              }
              className="flex h-[44px] cursor-pointer items-center justify-center gap-[8px] rounded-[10px] border border-identity-accent/35 bg-identity-tint/55 text-[13px] font-bold text-identity-accent transition-colors hover:bg-identity-accent hover:text-identity-on-accent"
            >
              <Building2Icon className="size-4" />
              <span>{isAr ? "دخول المكتب" : "Law Firm"}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                enterWorkspaceLoading("admin", "admin@example.com")
              }
              className="flex h-[44px] cursor-pointer items-center justify-center gap-[8px] rounded-[10px] border border-admin/35 bg-admin-soft/60 text-[13px] font-bold text-admin transition-colors hover:bg-admin hover:text-on-admin"
            >
              <ShieldCheckIcon className="size-4" />
              <span>{isAr ? "دخول الإدارة" : "Platform Admin"}</span>
            </button>
          </div>
        </div>

        {/* Clean Plain Text Footer Links */}
        <div className="flex flex-wrap items-center justify-center gap-[10px] border-t border-line/70 pt-[16px] text-[13px] text-j2-muted">
          <span>{isAr ? "ليس لديك مكتب محاماة بعد؟" : "New to Qadayana?"}</span>
          <Link
            href="/setup/account"
            className="font-bold text-identity-accent hover:underline"
          >
            {isAr ? "أنشئ مكتبك الآن" : "Create your firm"}
          </Link>
        </div>
      </section>
    </main>
  );
}
