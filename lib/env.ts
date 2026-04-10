function readEnv(name: string) {
  const value = process.env[name];
  return typeof value === "string" ? value.trim() : "";
}

function normalizeUrl(value: string) {
  if (!value) return "";
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  return `https://${value}`;
}

export function getAppUrl() {
  return (
    normalizeUrl(readEnv("APP_URL")) ||
    normalizeUrl(readEnv("NEXT_PUBLIC_APP_URL")) ||
    normalizeUrl(readEnv("VERCEL_PROJECT_PRODUCTION_URL")) ||
    normalizeUrl(readEnv("VERCEL_URL")) ||
    "http://localhost:3000"
  );
}

export function getAuthSecret() {
  return readEnv("AUTH_SECRET") || readEnv("NEXTAUTH_SECRET") || "dev-secret-change-me-123456789";
}

export function getStripeConfig() {
  return {
    secretKey: readEnv("STRIPE_SECRET_KEY"),
    webhookSecret: readEnv("STRIPE_WEBHOOK_SECRET"),
    proPriceId: readEnv("STRIPE_PRO_PRICE_ID"),
    businessPriceId: readEnv("STRIPE_BUSINESS_PRICE_ID"),
  };
}

export function getEmailConfig() {
  return {
    apiKey: readEnv("RESEND_API_KEY"),
    from: readEnv("EMAIL_FROM") || "FlowCapture <onboarding@resend.dev>",
  };
}

export function isStripeReady() {
  const config = getStripeConfig();
  return Boolean(config.secretKey);
}

export function isResendReady() {
  return Boolean(getEmailConfig().apiKey);
}
