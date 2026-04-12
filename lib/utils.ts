import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 60);
}

export function makeUniqueSlug(base: string, existingSlugs: string[]) {
  const normalizedBase = slugify(base) || "flowcapture";

  if (!existingSlugs.includes(normalizedBase)) {
    return normalizedBase;
  }

  let index = 2;
  let candidate = `${normalizedBase}-${index}`;

  while (existingSlugs.includes(candidate)) {
    index += 1;
    candidate = `${normalizedBase}-${index}`;
  }

  return candidate;
}

export function formatCurrency(amountInCents: number, currency = "EUR") {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
  }).format(amountInCents / 100);
}

export function parseJsonArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(String);
  }

  if (typeof value === "string" && value.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }

  return [];
}

export function deriveWorkspaceIdentity(email: string) {
  const localPart = email.split("@")[0] ?? "workspace";
  const cleaned = localPart
    .replace(/[._-]+/g, " ")
    .trim()
    .slice(0, 40);

  const humanName =
    cleaned
      .split(" ")
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ") || "Nouveau compte";

  return {
    name: humanName,
    workspaceName: `${humanName} Studio`,
  };
}
