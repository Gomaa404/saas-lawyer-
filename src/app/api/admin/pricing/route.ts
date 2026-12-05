import { NextRequest, NextResponse } from "next/server";
import { createEditPriceSchema, Locale } from "@/lib/schemas";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const locale: Locale = body?.locale === "en" ? "en" : "ar";
    if (body?.actorRole !== "admin") {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? "صلاحية مشرف المنصة مطلوبة لتعديل ونشر الأسعار"
              : "Platform admin authorization is required to modify and publish pricing",
        },
        { status: 403 }
      );
    }

    const parsed = createEditPriceSchema(locale).safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    return NextResponse.json({ ok: true, data: parsed.data });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
