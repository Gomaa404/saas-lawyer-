"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { FirmAccent, useAppStore } from "@/lib/store";
import { createBrandingSchema } from "@/lib/schemas";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2BrandMark,
  J2Button,
  J2PageHeader,
} from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import { toast } from "sonner";

type BrandingValues = {
  accent: FirmAccent;
  displayName: string;
};

export default function FirmBrandingPage() {
  const { state, saveFirmBranding } = useAppStore();
  const router = useRouter();
  const isAr = state.locale === "ar";

  const [logoError, setLogoError] = useState<string | null>(null);
  const [previewLogoUrl, setPreviewLogoUrl] = useState<string | null>(
    state.firmProfile.customLogoDataUrl
  );
  const [previewLogoName, setPreviewLogoName] = useState<string | null>(
    state.firmProfile.customLogoName
  );

  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BrandingValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createBrandingSchema(state.locale)),
    defaultValues: {
      accent: state.firmProfile.accent,
      displayName: isAr ? state.firmProfile.nameAr : state.firmProfile.nameEn,
    },
  });

  useEffect(() => {
    reset(
      {
        accent: state.firmProfile.accent,
        displayName: isAr ? state.firmProfile.nameAr : state.firmProfile.nameEn,
      },
      { keepErrors: false }
    );
  }, [state.locale, state.firmProfile.accent, state.firmProfile.nameAr, state.firmProfile.nameEn, isAr, reset]);

  const draftAccent = useWatch({ control, name: "accent" });
  const draftName = useWatch({ control, name: "displayName" });

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLogoError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg", "image/svg+xml", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setLogoError(
        isAr
          ? "صيغة الشعار غير مدعومة (استخدم PNG أو SVG أو JPG)"
          : "Unsupported file format (use PNG, SVG, or JPG)"
      );
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setLogoError(
        isAr
          ? "حجم ملف الشعار يجب ألا يتجاوز 2 ميجابايت"
          : "Logo file size must be under 2 MB"
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreviewLogoUrl(reader.result);
        setPreviewLogoName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (values: BrandingValues) => {
    saveFirmBranding(
      values.accent,
      values.displayName,
      previewLogoName,
      previewLogoUrl
    );
    toast.success(
      isAr ? "تم حفظ هوية المكتب بنجاح" : "Firm identity saved"
    );
    router.push("/firm");
  };

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <J2PageHeader
        title={isAr ? "هوية مكتبك" : "Your firm identity"}
        subtitle={
          isAr
            ? "عاين اللون والشعار قبل الحفظ. الألوان دي بتخص مكتبك ومساحة المحامين فيه فقط."
            : "Preview your accent and logo before saving. Changes apply only to this firm and its attorneys."
        }
      />

      <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[1fr_340px]">
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]"
        >
          <h2 className="text-[22px] font-bold text-ink">
            {isAr ? "اللون والشعار" : "Accent and logo"}
          </h2>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "اختار الهوية الافتراضية أو جرّب شعار ولون المكتب هنا."
              : "Use the default identity or try a sample firm logo and color."}
          </p>

          <div className="flex flex-wrap gap-[8px]">
            <J2Button
              type="button"
              j2Variant={draftAccent === "teal" ? "firm" : "outline"}
              onClick={() => setValue("accent", "teal", { shouldValidate: true })}
            >
              {isAr ? "هوية افتراضية · تركواز" : "Default identity · Teal"}
            </J2Button>
            <J2Button
              type="button"
              j2Variant={draftAccent === "indigo" ? "firm" : "outline"}
              onClick={() => setValue("accent", "indigo", { shouldValidate: true })}
            >
              {isAr ? "شعار المكتب · نيلي" : "Firm logo · Indigo"}
            </J2Button>
          </div>

          <J2FormField
            id="brand-name"
            label={isAr ? "اسم العرض في مساحة المكتب" : "Workspace display name"}
            error={errors.displayName?.message}
          >
            <J2Input
              id="brand-name"
              hasError={Boolean(errors.displayName)}
              {...register("displayName")}
            />
          </J2FormField>

          <J2FormField
            id="brand-logo"
            label={isAr ? "رفع شعار المكتب (اختياري)" : "Upload firm logo (optional)"}
            error={logoError ?? undefined}
            hint={
              previewLogoName
                ? isAr
                  ? `الملف المحدد: ${previewLogoName}`
                  : `Selected file: ${previewLogoName}`
                : isAr
                ? "PNG أو SVG أو JPG بحد أقصى 2 ميجابايت"
                : "PNG, SVG, or JPG up to 2 MB"
            }
          >
            <div className="flex flex-wrap items-center gap-[8px]">
              <input
                id="brand-logo"
                type="file"
                accept="image/png,image/jpeg,image/svg+xml,image/webp"
                onChange={handleLogoFileChange}
                className="text-[13px] text-j2-muted file:me-3 file:cursor-pointer file:rounded-[10px] file:border file:border-line file:bg-raised file:px-3 file:py-1.5 file:text-[13px] file:font-bold file:text-ink"
              />
              {previewLogoUrl && (
                <J2Button
                  type="button"
                  onClick={() => {
                    setPreviewLogoUrl(null);
                    setPreviewLogoName(null);
                  }}
                >
                  {isAr ? "استعادة الشعار الافتراضي" : "Reset logo"}
                </J2Button>
              )}
            </div>
          </J2FormField>

          {/* Live Contrast Preview Banner */}
          <div
            data-firm-theme={draftAccent === "indigo" ? "indigo" : undefined}
            className={cn(
              "flex flex-col gap-[6px] rounded-[16px] px-[22px] py-[18px] transition-colors",
              draftAccent === "indigo" ? "bg-ink text-white" : "bg-firm-hero text-white"
            )}
          >
            <span className="text-[12px] font-bold text-hero-muted">
              {draftAccent === "indigo"
                ? isAr
                  ? "معاينة الهوية المخصصة · نيلي"
                  : "Custom identity preview · Indigo"
                : isAr
                ? "معاينة الهوية الافتراضية"
                : "Default identity preview"}
            </span>
            <div className="flex items-center gap-[10px]">
              <J2BrandMark tone="firm" size="md" logoUrl={previewLogoUrl} />
              <span className="text-[22px] font-bold text-white">
                {draftName || (isAr ? "مكتب الرشيد للمحاماة" : "Al-Rashid Law Firm")}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-[8px] pt-2">
            <Link href="/firm">
              <J2Button type="button">
                {isAr ? "إلغاء والعودة" : "Cancel and go back"}
              </J2Button>
            </Link>
            <J2Button type="submit" j2Variant="firm">
              {isAr ? "حفظ هوية المكتب" : "Save firm identity"}
            </J2Button>
          </div>
        </form>

        <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-raised p-[20px]">
          <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface p-[14px]">
            <h3 className="text-[15px] font-bold text-ink">
              {isAr ? "الموقع العام ما بيتغيّرش" : "Public branding stays fixed"}
            </h3>
            <p className="text-[13px] leading-[19px] text-j2-muted">
              {isAr
                ? "الموقع العام يحتفظ بهوية قضايانا الخضراء الزمردية. تخصيص الهوية هنا يطبق على مساحة مكتبك وصفحة محاميه فقط."
                : "The public site keeps Qadayana’s emerald green identity. This customization applies only to your firm and its lawyer space."}
            </p>
          </div>
          <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface p-[14px]">
            <h3 className="text-[15px] font-bold text-ink">
              {isAr ? "رفع الشعار في التطبيق" : "Logo upload in production"}
            </h3>
            <p className="text-[13px] leading-[19px] text-j2-muted">
              {isAr
                ? "التجربة بتعرض شعارًا نموذجيًا. في التطبيق المصمم يضيف ملف شعار المكتب ويعاين وضوح اللون قبل الحفظ."
                : "This demo uses a sample mark. In production, upload the firm logo and preview contrast before saving."}
            </p>
          </div>
        </div>
      </div>
    </WorkspaceShell>
  );
}
