import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deriveWorkspaceIdentity, makeUniqueSlug, slugify } from "@/lib/utils";
import { signUpSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const formData = await request.formData();
  const parsed = signUpSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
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

  const identity = deriveWorkspaceIdentity(parsed.data.email);
  const slugBase = slugify(identity.workspaceName) || "workspace";
  const existingSlugs = await prisma.workspace.findMany({
    where: {
      slug: {
        startsWith: slugBase,
      },
    },
    select: { slug: true },
  });
  const workspaceSlug = makeUniqueSlug(
    identity.workspaceName,
    existingSlugs.map((workspace) => workspace.slug),
  );

  const passwordHash = await bcrypt.hash(parsed.data.password, 10);

  const user = await prisma.user.create({
    data: {
      name: identity.name,
      email: parsed.data.email,
      passwordHash,
    },
  });

  const workspace = await prisma.workspace.create({
    data: {
      name: identity.workspaceName,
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

  return NextResponse.redirect(new URL("/onboarding", request.url));
}
