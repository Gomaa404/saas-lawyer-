"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { MemberRecord } from "@/lib/demo-data";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2PageHeader,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

export function MembersProtectionView({
  scope,
}: {
  scope: "firm" | "platform";
}) {
  const { state, removeMember } = useAppStore();
  const isAr = state.locale === "ar";
  const isFirm = scope === "firm";
  const members = isFirm ? state.firmMembers : state.platformMembers;

  const [pendingMember, setPendingMember] = useState<MemberRecord | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleConfirmRemoval = async () => {
    if (!pendingMember || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/members/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope,
          memberId: pendingMember.id,
          actorRole: isFirm ? "firm" : "admin",
          locale: state.locale,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        toast.error(
          json.error ??
            (isAr ? "تعذر إزالة العضوية" : "Could not remove membership")
        );
        return;
      }
      const localRes = removeMember(scope, pendingMember.id);
      if (localRes.ok) {
        toast.success(
          isAr
            ? `تمت إزالة عضوية ${pendingMember.nameAr} من النطاق الحالي فقط`
            : `Removed ${pendingMember.nameEn} from current scope only`
        );
      }
      setPendingMember(null);
    } catch {
      toast.error(
        isAr
          ? "تعذر الاتصال بالخادم، حاول مرة أخرى"
          : "Network error, please retry"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderProtectionCopy = (member: MemberRecord) => {
    switch (member.protectionReason) {
      case "current_user":
        return {
          title: isAr ? "حسابك الحالي" : "Your account",
          desc: isAr
            ? "ما ينفعش تشيل عضويتك من الجلسة الحالية."
            : "You can’t remove your own membership.",
        };
      case "protected_admin":
        return {
          title: isAr ? "مسؤول محمي" : "Protected admin",
          desc: isAr
            ? "حسابات المسؤولين مش قابلة للإزالة من هنا."
            : "Admin accounts cannot be removed here.",
        };
      case "open_matters":
        return {
          title: isAr ? "يتطلب تسليم القضايا" : "Handoff required",
          desc: isAr
            ? "أعد إسناد القضايا المفتوحة قبل إزالة العضوية."
            : "Reassign open matters before removal.",
        };
      default:
        return {
          title: isAr ? "عضو نشط" : "Active member",
          desc: isAr
            ? "الإزالة تلغي العضوية فقط، مش الحساب."
            : "Removal revokes membership, not the account.",
        };
    }
  };

  return (
    <WorkspaceShell mode={isFirm ? "firm" : "admin"} useFirmBrandTitle={isFirm}>
      <J2PageHeader
        title={
          isAr
            ? isFirm
              ? "أعضاء المكتب"
              : "أعضاء المنصة"
            : isFirm
            ? "Firm members"
            : "Platform members"
        }
        subtitle={
          isAr
            ? isFirm
              ? `إدارة العضويات داخل ${state.firmProfile.nameAr} فقط.`
              : "إدارة وصول فريق المنصة، من غير تغيير بيانات المكاتب."
            : isFirm
            ? `Manage memberships within ${state.firmProfile.nameEn} only.`
            : "Manage platform staff access without changing firm records."
        }
        action={
          <Link href={isFirm ? "/firm/permissions" : "/admin/permissions"}>
            <J2Button type="button">
              {isAr
                ? isFirm
                  ? "صلاحيات المكتب"
                  : "صلاحيات المنصة"
                : isFirm
                ? "Firm permissions"
                : "Platform permissions"}
            </J2Button>
          </Link>
        }
      />

      {/* Protection Banner */}
      <div className="flex flex-col gap-[4px] rounded-[16px] bg-success-soft px-[18px] py-[14px] text-success">
        <p className="text-[15px] font-bold">
          {isAr ? "في حسابات ما ينفعش تتشال" : "Some accounts can’t be removed"}
        </p>
        <p className="text-[14px]">
          {isAr
            ? "حسابك الحالي وحسابات الأدمن محمية. عضو تاني ممكن يتشال لو عندك صلاحية ومفيش شغل لازم يتسلّم الأول."
            : "Your account and admin accounts are protected. Other members can be removed only if authorized and there’s no pending handoff."}
        </p>
      </div>

      {/* Members Card */}
      <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[24px]">
        <div className="flex items-center justify-between gap-[8px]">
          <h2 className="text-[20px] font-bold text-ink">
            {isAr ? "الأعضاء وحالة الوصول" : "Members and access"}
          </h2>
          <J2Status tone="neutral">
            {isAr
              ? isFirm
                ? "نطاق مكتب واحد"
                : "إدارة المنصة"
              : isFirm
              ? "One firm scope"
              : "Platform scope"}
          </J2Status>
        </div>

        <div className="flex flex-col divide-y divide-line">
          {members.map((member) => {
            const copy = renderProtectionCopy(member);
            return (
              <div
                key={member.id}
                className="flex flex-wrap items-center justify-between gap-[16px] py-[14px] first:pt-2 last:pb-2"
              >
                <div className="flex min-w-[200px] flex-1 flex-col gap-[2px]">
                  <span className="text-[16px] font-bold text-ink">
                    {isAr ? member.nameAr : member.nameEn}
                  </span>
                  <span className="text-[13px] text-j2-muted">
                    {isAr ? member.roleAr : member.roleEn}
                  </span>
                </div>

                <div className="flex min-w-[220px] flex-1 flex-col gap-[2px]">
                  <span
                    className={
                      member.protectionReason === "eligible"
                        ? "text-[14px] font-bold text-ink"
                        : "text-[14px] font-bold text-identity-accent"
                    }
                  >
                    {copy.title}
                  </span>
                  <span className="text-[13px] text-j2-muted">{copy.desc}</span>
                </div>

                <div className="flex items-center gap-[8px]">
                  {member.protectionReason === "eligible" ? (
                    <J2Button
                      type="button"
                      j2Variant="critical"
                      onClick={() => setPendingMember(member)}
                      className="min-h-[34px] rounded-[99px] px-[14px] py-[6px] text-[12px]"
                    >
                      {isAr ? "إزالة العضوية" : "Remove membership"}
                    </J2Button>
                  ) : member.protectionReason === "open_matters" ? (
                    <J2Status tone="neutral">
                      {isAr ? "غير متاح" : "Unavailable"}
                    </J2Status>
                  ) : (
                    <J2Status tone="neutral">
                      {isAr ? "محمي" : "Protected"}
                    </J2Status>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirmation AlertDialog (65:1149 / 65:1153) */}
      <AlertDialog
        open={Boolean(pendingMember)}
        onOpenChange={(open) => !open && setPendingMember(null)}
      >
        <AlertDialogContent className="rounded-[20px] border border-line bg-surface p-[22px] sm:max-w-[500px]">
          <AlertDialogHeader className="place-items-start text-start">
            <AlertDialogTitle className="text-[24px] font-bold leading-[35px] text-ink">
              {isAr ? "إزالة عضوية الفريق؟" : "Remove team membership?"}
            </AlertDialogTitle>

            {pendingMember && (
              <div className="my-1 flex w-full flex-col gap-[4px] rounded-[12px] bg-critical-soft px-[13px] py-[9px] text-critical">
                <p className="text-[14px] font-bold">
                  {isAr ? pendingMember.nameAr : pendingMember.nameEn}
                </p>
                <p className="text-[13px]">
                  {isAr
                    ? isFirm
                      ? `النطاق: ${state.firmProfile.nameAr}`
                      : "النطاق: إدارة منصة قضايانا"
                    : isFirm
                    ? `Scope: ${state.firmProfile.nameEn}`
                    : "Scope: Qadayana platform team"}
                </p>
              </div>
            )}

            <AlertDialogDescription className="text-[15px] leading-[22px] text-j2-muted">
              {isAr
                ? "هيتوقف وصول العضو للنطاق ده. الحساب نفسه والسجلات مش هيتمسحوا."
                : "This revokes access to the selected scope. The account and its records remain intact."}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-2 bg-transparent border-0 p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={submitting}
              onClick={handleConfirmRemoval}
              className="rounded-[99px] bg-critical-soft font-bold text-critical hover:opacity-90"
            >
              {submitting
                ? isAr
                  ? "جارٍ التنفيذ..."
                  : "Removing..."
                : isAr
                ? "تأكيد إزالة العضوية"
                : "Confirm removal"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </WorkspaceShell>
  );
}
