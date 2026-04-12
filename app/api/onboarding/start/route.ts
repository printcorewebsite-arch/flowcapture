import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { getTemplateById } from "@/lib/onboarding";
import { getPlanConfig } from "@/lib/plans";
import { prisma } from "@/lib/prisma";
import { makeUniqueSlug, slugify } from "@/lib/utils";

export async function POST(request: Request) {
  const session = await requireUser();

  if (!session?.workspaceId) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  const workspace = await prisma.workspace.findUnique({
    where: { id: session.workspaceId },
  });

  if (!workspace) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  const formCount = await prisma.form.count({
    where: { workspaceId: workspace.id },
  });
  const plan = getPlanConfig(workspace.plan as "FREE" | "PRO" | "BUSINESS");

  if (formCount >= plan.formLimit) {
    return NextResponse.redirect(new URL("/dashboard/billing?limit=forms", request.url));
  }

  const formData = await request.formData();
  const templateId = String(formData.get("templateId") ?? "");
  const template = getTemplateById(templateId);

  if (!template) {
    return NextResponse.redirect(new URL("/onboarding?error=invalid", request.url));
  }

  const existingSlugs = await prisma.form.findMany({
    where: { workspaceId: workspace.id },
    select: { slug: true },
  });

  const slug = makeUniqueSlug(
    slugify(template.title) || template.title,
    existingSlugs.map((entry) => entry.slug),
  );

  const form = await prisma.form.create({
    data: {
      workspaceId: workspace.id,
      title: template.title,
      description: template.description,
      slug,
      successMessage: template.successMessage,
      fields: {
        create: template.fields.map((field) => ({
          key: field.key,
          label: field.label,
          type: field.type,
          required: field.required,
          step: field.step,
          position: field.position,
          options: field.options?.length ? JSON.stringify(field.options) : null,
          scoringWeight: field.scoringWeight ?? 0,
        })),
      },
    },
  });

  return NextResponse.redirect(new URL(`/dashboard/forms/${form.id}/edit`, request.url));
}
