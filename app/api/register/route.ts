import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { makeUniqueSlug, slugify } from "@/lib/utils";
import { signUpSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const formData = await request.formData();
  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    workspaceName: formData.get("workspaceName"),
  });

  if (!parsed.success) {
    return NextResponse.redirect(new URL("/sign-up?error=invalid", request.url));
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });

  if (existingUser) {
    return NextResponse.redirect(new URL("/sign-in?error=exists", request.url));
  }

  const slugBase = slugify(parsed.data.workspaceName) || "workspace";
  const existingSlugs = await prisma.workspace.findMany({
    where: {
      slug: {
        startsWith: slugBase,
      },
    },
    select: { slug: true },
  });
  const workspaceSlug = makeUniqueSlug(
    parsed.data.workspaceName,
    existingSlugs.map((workspace) => workspace.slug),
  );

  const passwordHash = await bcrypt.hash(parsed.data.password, 10);

  const user = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
    },
  });

  const workspace = await prisma.workspace.create({
    data: {
      name: parsed.data.workspaceName,
      slug: workspaceSlug,
    },
  });

  await prisma.membership.create({
    data: {
      userId: user.id,
      workspaceId: workspace.id,
      role: "OWNER",
    },
  });

  await createSession(user.id);

  return NextResponse.redirect(new URL("/dashboard", request.url));
}
