import { NextRequest, NextResponse } from "next/server";
import { createRecoverySchema, Locale } from "@/lib/schemas";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const locale: Locale = body?.locale === "en" ? "en" : "ar";
    const parsed = createRecoverySchema(locale).safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // Generic non-enumerating response per Jam3tak security spec (60:5393)
    return NextResponse.json({
      ok: true,
      message:
        locale === "ar"
          ? "إذا كان البريد مرتبطًا بحساب مؤهل فسيصله رابط مؤقت لمرة واحدة."
          : "If the email is linked to an eligible account, a short-lived single-use link will be sent.",
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
