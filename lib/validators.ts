import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  workspaceName: z.string().min(2),
});

export const formFieldSchema = z.object({
  key: z.string().min(2),
  label: z.string().min(2),
  type: z.enum(["TEXT", "EMAIL", "PHONE", "NUMBER", "DATE", "SELECT", "RADIO", "CHECKBOX", "TEXTAREA"]),
  required: z.boolean().default(false),
  step: z.number().int().min(1).default(1),
  position: z.number().int().min(0).default(0),
  options: z.array(z.string()).optional(),
  scoringWeight: z.number().int().default(0),
});

export const formSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  slug: z.string().min(3),
  accentColor: z.string().default("#0f172a"),
  successMessage: z.string().optional(),
  calendlyUrl: z.string().url().optional().or(z.literal("")),
  requirePayment: z.boolean().default(false),
  paymentAmountCents: z.number().int().optional(),
  paymentLabel: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
});
