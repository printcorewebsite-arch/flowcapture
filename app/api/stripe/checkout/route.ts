import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { getPriceId, isBillingPlan, stripe } from "@/lib/billing";
import { getAppUrl } from "@/lib/env";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const origin = getAppUrl();
  const plan = searchParams.get("plan");
  const workspaceId = searchParams.get("workspaceId");
  const submissionId = searchParams.get("submissionId");

  if (!stripe) {
    return NextResponse.redirect(`${origin}/dashboard/billing?error=stripe_not_configured`);
  }

  if (workspaceId && plan && isBillingPlan(plan)) {
    const authSession = await requireUser();

    if (!authSession?.workspaceId || authSession.workspaceId !== workspaceId) {
      return NextResponse.redirect(`${origin}/sign-in`);
    }

    const workspace = await prisma.workspace.findUnique({
      where: { id: workspaceId },
    });

    if (!workspace) {
      return NextResponse.redirect(`${origin}/dashboard/billing`);
    }

    const priceId = getPriceId(plan);
    if (!priceId) {
      return NextResponse.redirect(`${origin}/dashboard/billing?error=missing_price`);
    }

    let customerId = workspace.stripeCustomerId ?? undefined;

    if (customerId) {
      try {
        await stripe.customers.retrieve(customerId);
      } catch {
        customerId = undefined;
        await prisma.workspace.update({
          where: { id: workspace.id },
          data: {
            stripeCustomerId: null,
          },
        });
      }
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "subscription",
      success_url: `${origin}/dashboard/billing?success=1`,
      cancel_url: `${origin}/dashboard/billing?canceled=1`,
      customer: customerId,
      customer_email: customerId ? undefined : authSession.email,
      client_reference_id: workspace.id,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      metadata: {
        workspaceId,
        plan,
      },
      subscription_data: {
        metadata: {
          workspaceId,
          plan,
        },
      },
      allow_promotion_codes: true,
    });

    return NextResponse.redirect(checkoutSession.url ?? `${origin}/dashboard/billing`);
  }

  if (submissionId) {
    const submission = await prisma.submission.findUnique({
      where: { id: submissionId },
      include: {
        form: true,
      },
    });

    if (!submission || !submission.form.paymentAmountCents) {
      return NextResponse.redirect(`${origin}/dashboard`);
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${origin}/f/${submission.form.slug}?paid=1`,
      cancel_url: `${origin}/f/${submission.form.slug}?canceled=1`,
      customer_email: submission.leadEmail ?? undefined,
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: submission.form.paymentLabel ?? submission.form.title,
            },
            unit_amount: submission.form.paymentAmountCents,
          },
          quantity: 1,
        },
      ],
      metadata: {
        submissionId: submission.id,
        formId: submission.formId,
      },
      payment_intent_data: {
        metadata: {
          submissionId: submission.id,
          formId: submission.formId,
        },
      },
    });

    return NextResponse.redirect(checkoutSession.url ?? `${origin}/f/${submission.form.slug}`);
  }

  return NextResponse.redirect(`${origin}/dashboard/billing`);
}
