"use client";

import React, { useEffect, useState } from "react";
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

export default function SignInPage() {
  const { state, setRole, toggleLocale } = useAppStore();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const isAr = state.locale === "ar";
  const isDark = resolvedTheme === "dark";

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
    <main className="grid min-h-dvh grid-cols-1 bg-canvas lg:grid-cols-2">
      {/* Brand / Overview Half (no navbar) */}
      <section className="flex flex-col justify-between gap-[32px] bg-admin-hero px-[56px] py-[44px] max-sm:px-[24px] max-sm:py-[32px]">
        <Link href="/" className="inline-flex w-fit items-center gap-[10px]">
          <J2BrandMark tone="admin" size="sm" />
          <span className="text-[20px] font-bold leading-[28px] text-on-hero">
            {isAr ? "قضايانا" : "Qadayana"}
          </span>
        </Link>

        <div className="flex flex-col gap-[16px]">
          <p
            dir="ltr"
            className="font-latin text-start text-[12px] font-bold tracking-[0.08em] text-hero-muted"
          >
            QADAYANA &nbsp;/&nbsp; WORKSPACE ACCESS
          </p>
          <h1 className="text-[48px] font-bold leading-[1.28] text-on-hero max-xl:text-[40px] max-sm:text-[32px]">
            {isAr ? (
              <>
                من أول قضية
                <br />
                لآخر جلسة.
              </>
            ) : (
              <>
                From the first matter
                <br />
                to the final hearing.
              </>
            )}
          </h1>
          <p className="max-w-[460px] text-[16px] leading-[1.65] text-hero-muted">
            {isAr
              ? "منصة موحّدة لمكاتب المحاماة وإدارة المنصة. كل مكتب يدير محاميه وموكليه وقضاياه وجلساته في مساحة مستقلة."
              : "Unified platform for law firms and platform administrators. Every firm manages its lawyers, clients, matters, and hearings in an isolated workspace."}
          </p>
        </div>

        {/* Two System Dashboards Only: Firm & Admin */}
        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
          <div className="rounded-[14px] border border-white/12 bg-white/5 px-[16px] py-[14px]">
            <div className="mb-[6px] flex items-center gap-[8px] text-[13px] font-bold text-on-hero">
              <Building2Icon className="size-4 text-admin-soft" />
              <span>{isAr ? "مكاتب المحاماة" : "Law firms"}</span>
            </div>
            <p className="text-[12px] leading-[18px] text-hero-muted">
              {isAr
                ? "إدارة القضايا، الجلسات، المستندات، المحامين، والموكلين داخل المكتب."
                : "Full firm operations for matters, hearings, documents, lawyers, and clients."}
            </p>
          </div>

          <div className="rounded-[14px] border border-white/12 bg-white/5 px-[16px] py-[14px]">
            <div className="mb-[6px] flex items-center gap-[8px] text-[13px] font-bold text-on-hero">
              <ShieldCheckIcon className="size-4 text-admin-soft" />
              <span>{isAr ? "إدارة المنصة" : "Platform administration"}</span>
            </div>
            <p className="text-[12px] leading-[18px] text-hero-muted">
              {isAr
                ? "متابعة المكاتب المشتركة، الباقات، التسعير، وصلاحيات فريق المنصة."
                : "Oversee subscribed firms, pricing plans, and internal admin access."}
            </p>
          </div>
        </div>
      </section>

      {/* Clean Centered Form Half */}
      <section className="flex flex-col items-center justify-center bg-canvas px-[40px] py-[36px] max-sm:px-[16px] max-sm:py-[24px]">
        <div className="flex w-full max-w-[440px] flex-col gap-[16px] rounded-[20px] border border-line bg-surface p-[32px] shadow-sm max-sm:p-[20px]">
          <div className="flex items-start justify-between gap-[12px]">
            <div className="flex flex-col gap-[4px]">
              <h2 className="text-[28px] font-bold leading-[1.3] text-ink">
                {isAr ? "تسجيل الدخول" : "Sign in"}
              </h2>
              <p className="text-[13px] leading-[20px] text-j2-muted">
                {isAr
                  ? "الدخول مخصص لحسابات مكاتب المحاماة وإدارة المنصة فقط."
                  : "Access is scoped exclusively to law firm owners and platform admins."}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-[4px]">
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
                className="flex size-[32px] cursor-pointer items-center justify-center rounded-[9px] text-j2-muted transition-colors hover:bg-raised hover:text-ink"
              >
                {isDark ? (
                  <SunIcon className="size-[16px]" />
                ) : (
                  <MoonIcon className="size-[16px]" />
                )}
              </button>
              <button
                type="button"
                aria-label={
                  isAr
                    ? "Switch language to English"
                    : "تغيير اللغة إلى العربية"
                }
                onClick={toggleLocale}
                className="flex size-[32px] cursor-pointer items-center justify-center rounded-[9px] text-j2-muted transition-colors hover:bg-raised hover:text-ink"
              >
                <GlobeIcon className="size-[16px]" />
              </button>
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-[13px]"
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
                {...register("password")}
              />
            </J2FormField>

            <div className="flex flex-wrap items-center justify-between gap-[8px] pt-1">
              <J2Button
                type="submit"
                j2Variant="firm"
                disabled={isSubmitting}
                className="min-w-[140px]"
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
                className="text-[13px] font-bold text-j2-muted transition-colors hover:text-ink"
              >
                {isAr ? "نسيت كلمة المرور؟" : "Forgot password?"}
              </Link>
            </div>
          </form>

          <div className="border-t border-line pt-[14px]">
            <p className="mb-[8px] text-[13px] font-bold text-ink">
              {isAr
                ? "دخول تجريبي سريع (مكاتب وإدارة فقط)"
                : "Quick demo sign-in (Firm & Admin only)"}
            </p>
            <div className="grid grid-cols-2 gap-[10px]">
              <J2Button
                type="button"
                j2Variant="firm"
                className="justify-center"
                onClick={() =>
                  enterWorkspaceLoading("firm", "owner@example.com")
                }
              >
                {isAr ? "دخول المكتب" : "Law Firm"}
              </J2Button>
              <J2Button
                type="button"
                j2Variant="admin"
                className="justify-center"
                onClick={() =>
                  enterWorkspaceLoading("admin", "admin@example.com")
                }
              >
                {isAr ? "دخول الإدارة" : "Platform Admin"}
              </J2Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-[8px] rounded-[12px] bg-raised px-[14px] py-[10px] text-[12px]">
            <span className="text-j2-muted">
              {isAr ? "ليس لديك مكتب بعد؟" : "New law firm?"}
            </span>
            <div className="flex items-center gap-[12px]">
              <Link
                href="/setup/account"
                className="font-bold text-identity-accent hover:underline"
              >
                {isAr ? "أنشئ مكتبك" : "Create firm"}
              </Link>
              <span className="text-line">·</span>
              <Link
                href="/"
                className="font-bold text-j2-muted hover:text-ink"
              >
                {isAr ? "الموقع الرئيسي" : "Main site"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
