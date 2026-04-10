import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { getPlanConfig } from "@/lib/plans";
import { prisma } from "@/lib/prisma";
import { makeUniqueSlug, slugify } from "@/lib/utils";

export async function POST(request: Request) {
  const user = await requireUser();

  if (!user?.workspaceId) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  const workspace = await prisma.workspace.findUnique({
    where: { id: user.workspaceId },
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
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const requestedSlug = slugify(String(formData.get("slug") ?? title));

  if (!title) {
    return NextResponse.redirect(new URL("/dashboard/forms/new?error=invalid", request.url));
  }

  const existingSlugs = await prisma.form.findMany({
    where: { workspaceId: workspace.id },
    select: { slug: true },
  });
  const slug = makeUniqueSlug(
    requestedSlug || title,
    existingSlugs.map((form) => form.slug),
  );

  const form = await prisma.form.create({
    data: {
      workspaceId: workspace.id,
      title,
      description,
      slug,
      fields: {
        create: [
          {
            key: "full_name",
            label: "Votre nom",
            type: "TEXT",
            required: true,
            step: 1,
            position: 1,
          },
          {
            key: "email",
            label: "Email",
            type: "EMAIL",
            required: true,
            step: 1,
            position: 2,
          },
          {
            key: "need",
            label: "Votre besoin",
            type: "TEXTAREA",
            required: true,
            step: 2,
            position: 1,
          },
        ],
      },
    },
  });

  return NextResponse.redirect(new URL(`/dashboard/forms/${form.id}/edit`, request.url));
}
