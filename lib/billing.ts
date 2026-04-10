import Stripe from "stripe";
import { getStripeConfig } from "@/lib/env";

const stripeConfig = getStripeConfig();

export const stripe =
  stripeConfig.secretKey
    ? new Stripe(stripeConfig.secretKey, {
        apiVersion: "2024-06-20",
      })
    : null;

export function getPriceId(plan: "PRO" | "BUSINESS") {
  if (plan === "PRO") {
    return stripeConfig.proPriceId;
  }

  return stripeConfig.businessPriceId;
}

export function isBillingPlan(plan: string): plan is "PRO" | "BUSINESS" {
  return plan === "PRO" || plan === "BUSINESS";
}
