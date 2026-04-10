import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateScore, evaluateRules } from "@/lib/form-engine";
import { getAppUrl } from "@/lib/env";
import { sendLeadConfirmationEmail, sendOwnerNotificationEmail } from "@/lib/mail";
import { getPlanConfig } from "@/lib/plans";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const body = await request.json();
  const answers = (body.answers ?? {}) as Record<string, string | string[]>;

  const form = await prisma.form.findUnique({
    where: { slug },
    include: {
      fields: true,
      rules: true,
      workspace: {
        include: {
          memberships: {
            include: {
              user: true,
            },
            take: 1,
          },
        },
      },
    },
  });

  if (!form) {
    return NextResponse.json({ success: false, message: "Formulaire introuvable" }, { status: 404 });
  }

  if (form.status !== "PUBLISHED") {
    return NextResponse.json({ success: false, message: "Ce formulaire n est pas publie." }, { status: 403 });
  }

  const requiredField = form.fields.find((field) => {
    if (!field.required) return false;

    const value = answers[field.key];
    return (
      value === undefined ||
      value === null ||
      value === "" ||
      (Array.isArray(value) && value.length === 0)
    );
  });

  if (requiredField) {
    return NextResponse.json(
      {
        success: false,
        message: `Le champ "${requiredField.label}" est requis.`,
      },
      { status: 400 },
    );
  }

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const monthlyUsage = await prisma.submission.count({
    where: {
      form: {
        workspaceId: form.workspaceId,
      },
      createdAt: {
        gte: startOfMonth,
      },
    },
  });

  const plan = getPlanConfig(form.workspace.plan as "FREE" | "PRO" | "BUSINESS");
  if (monthlyUsage >= plan.submissionLimit) {
    return NextResponse.json(
      {
        success: false,
        message: "La limite mensuelle de votre plan a ete atteinte.",
      },
      { status: 403 },
    );
  }

  const baseScore = calculateScore(form.fields, answers);
  const evaluation = evaluateRules(form, answers, baseScore);

  const submission = await prisma.submission.create({
    data: {
      formId: form.id,
      leadName: String(answers.full_name ?? answers.name ?? "") || null,
      leadEmail: String(answers.email ?? "") || null,
      leadPhone: String(answers.phone ?? "") || null,
      answers: JSON.stringify(answers),
      score: evaluation.score,
      isQualified: evaluation.isQualified,
      tags: evaluation.tags.length ? JSON.stringify(evaluation.tags) : null,
      redirectTarget: evaluation.redirectTarget,
      status: evaluation.isQualified ? "QUALIFIED" : "NEW",
    },
  });

  const ownerEmail = form.workspace.memberships[0]?.user.email;
  await Promise.allSettled([
    submission.leadEmail ? sendLeadConfirmationEmail(submission.leadEmail, form.title) : Promise.resolve(false),
    ownerEmail ? sendOwnerNotificationEmail(ownerEmail, form.title, submission.leadName) : Promise.resolve(false),
  ]);

  let paymentUrl: string | null = null;
  if (form.requirePayment && form.paymentAmountCents) {
    paymentUrl = `${getAppUrl()}/api/stripe/checkout?submissionId=${submission.id}`;
  }

  return NextResponse.json({
    success: true,
    message: form.successMessage ?? "Merci, votre demande a bien ete envoyee.",
    redirectUrl: evaluation.redirectTarget,
    paymentUrl,
  });
}
