import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { makeUniqueSlug, slugify } from "@/lib/utils";

function extractIndexedEntries(formData: FormData, prefix: "fields" | "rules") {
  const map = new Map<number, Record<string, FormDataEntryValue>>();

  for (const [key, value] of formData.entries()) {
    if (!key.startsWith(`${prefix}.`)) continue;

    const match = key.match(new RegExp(`^${prefix}\\.(\\d+)\\.(.+)$`));
    if (!match) continue;

    const index = Number(match[1]);
    const field = match[2];
    const record = map.get(index) ?? {};
    record[field] = value;
    map.set(index, record);
  }

  return Array.from(map.values());
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ formId: string }> },
) {
  const { formId } = await params;
  const user = await requireUser();

  if (!user?.workspaceId) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  const editableForm = await prisma.form.findFirst({
    where: {
      id: formId,
      workspaceId: user.workspaceId,
    },
    include: {
      fields: {
        select: { id: true },
      },
    },
  });

  if (!editableForm) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  const formData = await request.formData();
  const requestedSlug = slugify(String(formData.get("slug") ?? ""));
  const conflictingSlugs = await prisma.form.findMany({
    where: {
      workspaceId: user.workspaceId,
      NOT: { id: formId },
    },
    select: { slug: true },
  });
  const nextSlug = makeUniqueSlug(
    requestedSlug || String(formData.get("title") ?? ""),
    conflictingSlugs.map((entry) => entry.slug),
  );

  await prisma.form.update({
    where: { id: formId },
    data: {
      title: String(formData.get("title") ?? ""),
      slug: nextSlug,
      description: String(formData.get("description") ?? ""),
      successMessage: String(formData.get("successMessage") ?? ""),
      successRedirectUrl: String(formData.get("successRedirectUrl") ?? "") || null,
      qualifiedRedirectUrl: String(formData.get("qualifiedRedirectUrl") ?? "") || null,
      disqualifiedRedirectUrl: String(formData.get("disqualifiedRedirectUrl") ?? "") || null,
      calendlyUrl: String(formData.get("calendlyUrl") ?? "") || null,
      requirePayment: String(formData.get("requirePayment")) === "true",
      paymentAmountCents: Number(formData.get("paymentAmountCents") ?? 0) || null,
      paymentLabel: String(formData.get("paymentLabel") ?? "") || null,
      status: String(formData.get("status") ?? "DRAFT"),
    },
  });

  const incomingFields = extractIndexedEntries(formData, "fields")
    .filter((field) => field.label && field.key)
    .map((field) => ({
      id: String(field.id ?? ""),
      key: String(field.key),
      label: String(field.label),
      type: String(field.type),
      required: field.required === "on",
      step: Number(field.step ?? 1),
      position: Number(field.position ?? 0),
      scoringWeight: Number(field.scoringWeight ?? 0),
      options: String(field.options ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    }));

  if (incomingFields.length > 0) {
    const existingFieldIds = editableForm.fields.map((field) => field.id);
    const incomingFieldIds = incomingFields.map((field) => field.id).filter(Boolean);
    const deletedFieldIds = existingFieldIds.filter((id) => !incomingFieldIds.includes(id));

    if (deletedFieldIds.length) {
      await prisma.formField.deleteMany({
        where: {
          id: { in: deletedFieldIds },
        },
      });
    }

    for (const field of incomingFields) {
      if (field.id) {
        await prisma.formField.update({
          where: { id: field.id },
          data: {
            key: field.key,
            label: field.label,
            type: field.type,
            required: field.required,
            step: field.step,
            position: field.position,
            scoringWeight: field.scoringWeight,
            options: field.options.length ? JSON.stringify(field.options) : null,
          },
        });
      } else {
        await prisma.formField.create({
          data: {
            formId,
            key: field.key,
            label: field.label,
            type: field.type,
            required: field.required,
            step: field.step,
            position: field.position,
            scoringWeight: field.scoringWeight,
            options: field.options.length ? JSON.stringify(field.options) : null,
          },
        });
      }
    }
  }

  await prisma.automationRule.deleteMany({
    where: { formId },
  });

  const rules = extractIndexedEntries(formData, "rules")
    .filter((rule) => rule.name)
    .map((rule) => ({
      formId,
      name: String(rule.name),
      fieldKey: String(rule.fieldKey ?? "") || null,
      operator: String(rule.operator ?? "equals"),
      value: String(rule.value ?? "") || null,
      tag: String(rule.tag ?? "") || null,
      scoreDelta: Number(rule.scoreDelta ?? 0),
      scoreGt: String(rule.operator ?? "") === "score_gt" ? Number(rule.value ?? 0) : null,
      redirectUrl: String(rule.redirectUrl ?? "") || null,
    }));

  if (rules.length) {
    await prisma.automationRule.createMany({
      data: rules,
    });
  }

  return NextResponse.redirect(new URL(`/dashboard/forms/${formId}/edit`, request.url));
}
