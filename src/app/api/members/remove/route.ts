import { NextRequest, NextResponse } from "next/server";
import { INITIAL_FIRM_MEMBERS, INITIAL_PLATFORM_MEMBERS } from "@/lib/demo-data";
import { Locale } from "@/lib/schemas";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const locale: Locale = body?.locale === "en" ? "en" : "ar";
    const scope = body?.scope === "platform" ? "platform" : "firm";
    const memberId = String(body?.memberId ?? "");
    const actorRole = body?.actorRole;

    if (
      (scope === "firm" && actorRole !== "firm") ||
      (scope === "platform" && actorRole !== "admin")
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? "غير مصرح بإزالة أعضاء خارج النطاق المحدد"
              : "Unauthorized to remove members outside the authorized scope",
        },
        { status: 403 }
      );
    }

    const pool =
      scope === "firm" ? INITIAL_FIRM_MEMBERS : INITIAL_PLATFORM_MEMBERS;
    const target = pool.find((m) => m.id === memberId);
    if (!target) {
      return NextResponse.json(
        {
          ok: false,
          error: locale === "ar" ? "العضو غير موجود" : "Member not found",
        },
        { status: 404 }
      );
    }

    if (target.protectionReason !== "eligible") {
      const reasonsAr = {
        current_user: "لا يمكنك إزالة عضوية حسابك الحالي.",
        protected_admin: "حسابات المسؤولين محمية ولا يمكن إزالتها.",
        open_matters: "يجب إعادة إسناد القضايا المفتوحة قبل إزالة المحامي.",
      };
      const reasonsEn = {
        current_user: "You cannot remove your own active membership.",
        protected_admin: "Admin accounts are protected and cannot be removed.",
        open_matters: "Open matters must be reassigned before removal.",
      };
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? reasonsAr[target.protectionReason]
              : reasonsEn[target.protectionReason],
        },
        { status: 403 }
      );
    }

    return NextResponse.json({
      ok: true,
      removedId: target.id,
      scope,
      auditedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
