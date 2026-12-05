import { NextRequest, NextResponse } from "next/server";
import { createCustomQuoteSchema, Locale } from "@/lib/schemas";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const locale: Locale = body?.locale === "en" ? "en" : "ar";
    const parsed = createCustomQuoteSchema(locale).safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      quoteId: "QT-2026-104",
      chargedAmount: 0,
      data: parsed.data,
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
