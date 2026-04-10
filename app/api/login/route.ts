import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return NextResponse.redirect(new URL("/sign-in?error=invalid", request.url));
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return NextResponse.redirect(new URL("/sign-in?error=invalid", request.url));
  }

  await createSession(user.id);

  return NextResponse.redirect(new URL("/dashboard", request.url));
}
