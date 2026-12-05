import { NextRequest, NextResponse } from "next/server";
import {
  createAccountSetupSchema,
  createFirmSchema,
  Locale,
} from "@/lib/schemas";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const locale: Locale = body?.locale === "en" ? "en" : "ar";
    const step = body?.step;

    if (step === "account") {
      const parsed = createAccountSetupSchema(locale).safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, errors: parsed.error.flatten().fieldErrors },
          { status: 400 }
        );
      }
      return NextResponse.json({ ok: true, data: parsed.data });
    }

    if (step === "firm") {
      const parsed = createFirmSchema(locale).safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, errors: parsed.error.flatten().fieldErrors },
          { status: 400 }
        );
      }
      return NextResponse.json({
        ok: true,
        firmId: "FIR-0104",
        data: parsed.data,
      });
    }

    return NextResponse.json({ ok: false }, { status: 400 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
