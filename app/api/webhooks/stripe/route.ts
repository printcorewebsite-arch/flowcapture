import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripeConfig } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/billing";

function toDate(timestamp?: number | null) {
  return typeof timestamp === "number" ? new Date(timestamp * 1000) : null;
}

export async function POST(request: Request) {
  const { webhookSecret } = getStripeConfig();

  if (!stripe || !webhookSecret) {
    return NextResponse.json({ ok: true });
  }

  const body = await request.text();
  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Webhook signature invalid" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const workspaceId = session.metadata?.workspaceId;
    const plan = session.metadata?.plan as "PRO" | "BUSINESS" | undefined;
    const submissionId = session.metadata?.submissionId;

    if (workspaceId && plan) {
      await prisma.workspace.update({
        where: { id: workspaceId },
        data: {
          plan,
          stripeCustomerId: typeof session.customer === "string" ? session.customer : null,
          stripeSubscriptionId: typeof session.subscription === "string" ? session.subscription : null,
          stripePriceId: null,
          stripeSubscriptionStatus: session.status ?? "complete",
        },
      });
    }

    if (submissionId) {
      await prisma.submission.update({
        where: { id: submissionId },
        data: {
          paymentStatus: "paid",
          status: "PAID",
          paymentIntentId: typeof session.payment_intent === "string" ? session.payment_intent : null,
        },
      });
    }
  }

  if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const subscription = event.data.object as Stripe.Subscription;
    const workspaceId = subscription.metadata?.workspaceId;
    const planFromMetadata = subscription.metadata?.plan;
    const firstPriceId = subscription.items.data[0]?.price.id ?? null;
    const resolvedPlan =
      planFromMetadata === "BUSINESS" || planFromMetadata === "PRO"
        ? planFromMetadata
        : firstPriceId === process.env.STRIPE_BUSINESS_PRICE_ID
          ? "BUSINESS"
          : firstPriceId === process.env.STRIPE_PRO_PRICE_ID
            ? "PRO"
            : "FREE";

    if (workspaceId) {
      await prisma.workspace.update({
        where: { id: workspaceId },
        data: {
          plan: subscription.status === "active" || subscription.status === "trialing"
            ? resolvedPlan
            : "FREE",
          stripeCustomerId: typeof subscription.customer === "string" ? subscription.customer : null,
          stripeSubscriptionId: subscription.id,
          stripePriceId: firstPriceId,
          stripeSubscriptionStatus: subscription.status,
          stripeCurrentPeriodEnd: toDate(subscription.current_period_end),
        },
      });
    }
  }

  return NextResponse.json({ received: true });
}
