import { NextRequest, NextResponse } from "next/server";
import { createSignInSchema, Locale } from "@/lib/schemas";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const locale: Locale = body?.locale === "en" ? "en" : "ar";
    const parsed = createSignInSchema(locale).safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const role = email.includes("admin") ? "admin" : "firm";

    return NextResponse.json({
      ok: true,
      role,
      email: parsed.data.email,
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
