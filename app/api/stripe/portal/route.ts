import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { getAppUrl } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/billing";

export async function GET(request: Request) {
  const appUrl = getAppUrl();
  const session = await requireUser();

  if (!session?.workspaceId) {
    return NextResponse.redirect(`${appUrl}/sign-in`);
  }

  if (!stripe) {
    return NextResponse.redirect(`${appUrl}/dashboard/billing?error=stripe_not_configured`);
  }

  const workspace = await prisma.workspace.findUnique({
    where: { id: session.workspaceId },
    select: {
      stripeCustomerId: true,
    },
  });

  if (!workspace?.stripeCustomerId) {
    return NextResponse.redirect(`${appUrl}/dashboard/billing?error=no_customer`);
  }

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: workspace.stripeCustomerId,
    return_url: `${appUrl}/dashboard/billing`,
  });

  return NextResponse.redirect(portalSession.url);
}
