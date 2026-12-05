import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCyclePricing } from "@/lib/pricing-plans";

const stripeCheckoutSchema = z.object({
  plan: z.enum(["essential", "professional"]),
  cycle: z.enum(["monthly", "annual"]).default("monthly"),
  monthlyPrice: z.coerce.number().int().min(49).max(9999).optional(),
  email: z.string().trim().email().optional(),
  firmName: z.string().trim().max(120).optional(),
  locale: z.enum(["ar", "en"]).default("ar"),
});

const DEFAULT_MONTHLY_PRICES: Record<"essential" | "professional", number> = {
  essential: 149,
  professional: 329,
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = stripeCheckoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { plan, cycle, email, firmName, locale } = parsed.data;
    const baseMonthly = parsed.data.monthlyPrice ?? DEFAULT_MONTHLY_PRICES[plan];
    const pricing = getCyclePricing(baseMonthly, cycle);

    const amountSar =
      cycle === "annual" ? pricing.annualTotal : pricing.effectiveMonthly;
    const unitAmountHalalas = amountSar * 100;

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY?.trim();
    const origin = req.nextUrl.origin;

    if (stripeSecretKey) {
      const productName =
        plan === "essential"
          ? locale === "ar"
            ? "قضايانا — الباقة الأساسية"
            : "Qadayana — Essential Plan"
          : locale === "ar"
          ? "قضايانا — الباقة الاحترافية"
          : "Qadayana — Professional Plan";

      const params = new URLSearchParams();
      params.set("mode", "subscription");
      params.set(
        "success_url",
        `${origin}/firm/billing/confirmed?plan=${plan}&cycle=${cycle}&provider=stripe&session_id={CHECKOUT_SESSION_ID}`
      );
      params.set(
        "cancel_url",
        `${origin}/firm/billing/checkout?plan=${plan}&cycle=${cycle}&canceled=1`
      );
      params.set("line_items[0][price_data][currency]", "sar");
      params.set(
        "line_items[0][price_data][unit_amount]",
        String(unitAmountHalalas)
      );
      params.set(
        "line_items[0][price_data][recurring][interval]",
        cycle === "annual" ? "year" : "month"
      );
      params.set("line_items[0][price_data][product_data][name]", productName);
      if (firmName) {
        params.set(
          "line_items[0][price_data][product_data][description]",
          firmName
        );
      }
      params.set("line_items[0][quantity]", "1");
      if (email) {
        params.set("customer_email", email);
      }
      params.set("metadata[plan]", plan);
      params.set("metadata[cycle]", cycle);

      const stripeRes = await fetch(
        "https://api.stripe.com/v1/checkout/sessions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${stripeSecretKey}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
        }
      );

      const stripeJson = (await stripeRes.json()) as {
        id?: string;
        url?: string;
        error?: { message?: string };
      };

      if (!stripeRes.ok || !stripeJson.url) {
        return NextResponse.json(
          {
            ok: false,
            error:
              stripeJson.error?.message ??
              (locale === "ar"
                ? "تعذر إنشاء جلسة الدفع التجريبية في Stripe"
                : "Could not create Stripe test checkout session"),
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "stripe_checkout",
        sessionId: stripeJson.id,
        checkoutUrl: stripeJson.url,
        amountSar,
        unitAmountHalalas,
        plan,
        cycle,
      });
    }

    // Fallback when STRIPE_SECRET_KEY is not configured yet: Test Mode sandbox session
    const sandboxSessionId = `cs_test_qadayana_${plan}_${cycle}_${Date.now().toString(36)}`;
    return NextResponse.json({
      ok: true,
      mode: "stripe_test_sandbox",
      sessionId: sandboxSessionId,
      amountSar,
      unitAmountHalalas,
      currency: "SAR",
      plan,
      cycle,
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
