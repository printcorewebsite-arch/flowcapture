import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const user = await prisma.user.upsert({
    where: { email: "founder@flowcapture.app" },
    update: {},
    create: {
      email: "founder@flowcapture.app",
      name: "FlowCapture Demo",
      passwordHash,
    },
  });

  const workspace = await prisma.workspace.upsert({
    where: { slug: "flowcapture-demo" },
    update: {},
    create: {
      name: "FlowCapture Demo",
      slug: "flowcapture-demo",
      plan: "PRO",
    },
  });

  await prisma.membership.upsert({
    where: {
      userId_workspaceId: {
        userId: user.id,
        workspaceId: workspace.id,
      },
    },
    update: {},
    create: {
      userId: user.id,
      workspaceId: workspace.id,
      role: "OWNER",
    },
  });

  const form = await prisma.form.upsert({
    where: { slug: "audit-growth-call" },
    update: {
      title: "Diagnostic croissance + appel de cadrage",
      description: "Qualifiez vos prospects, scorez-les, puis redirigez-les vers un appel ou un paiement.",
      status: "PUBLISHED",
      successMessage: "Merci. Si votre besoin est prioritaire, vous pouvez reserver un appel juste apres.",
      qualifiedRedirectUrl: "https://calendly.com/demo/discovery",
      disqualifiedRedirectUrl: "https://flowcapture.app/merci",
      calendlyUrl: "https://calendly.com/demo/discovery",
    },
    create: {
      workspaceId: workspace.id,
      title: "Diagnostic croissance + appel de cadrage",
      description: "Qualifiez vos prospects, scorez-les, puis redirigez-les vers un appel ou un paiement.",
      slug: "audit-growth-call",
      status: "PUBLISHED",
      successMessage: "Merci. Si votre besoin est prioritaire, vous pouvez reserver un appel juste apres.",
      qualifiedRedirectUrl: "https://calendly.com/demo/discovery",
      disqualifiedRedirectUrl: "https://flowcapture.app/merci",
      calendlyUrl: "https://calendly.com/demo/discovery",
    },
  });

  await prisma.formField.deleteMany({
    where: { formId: form.id },
  });

  await prisma.formField.createMany({
    data: [
      {
        formId: form.id,
        key: "full_name",
        label: "Votre nom",
        type: "TEXT",
        required: true,
        step: 1,
        position: 1,
      },
      {
        formId: form.id,
        key: "email",
        label: "Email pro",
        type: "EMAIL",
        required: true,
        step: 1,
        position: 2,
      },
      {
        formId: form.id,
        key: "company_size",
        label: "Taille d'equipe",
        type: "SELECT",
        required: true,
        step: 2,
        position: 1,
        options: JSON.stringify(["Solo", "2-10", "11-50", "50+"]),
        scoringWeight: 2,
      },
      {
        formId: form.id,
        key: "urgency",
        label: "Quand voulez-vous lancer ?",
        type: "RADIO",
        required: true,
        step: 2,
        position: 2,
        options: JSON.stringify(["Cette semaine", "Ce mois-ci", "Ce trimestre", "Plus tard"]),
        scoringWeight: 3,
      },
      {
        formId: form.id,
        key: "budget",
        label: "Budget disponible",
        type: "SELECT",
        required: true,
        step: 3,
        position: 1,
        options: JSON.stringify(["< 1000 EUR", "1000-3000 EUR", "3000-10000 EUR", "10000+ EUR"]),
        scoringWeight: 4,
      },
    ],
  });

  await prisma.automationRule.deleteMany({
    where: { formId: form.id },
  });

  await prisma.automationRule.createMany({
    data: [
      {
        formId: form.id,
        name: "Lead qualifie si budget eleve",
        fieldKey: "budget",
        operator: "equals",
        value: "3000-10000 EUR",
        tag: "budget-fit",
        scoreDelta: 4,
      },
      {
        formId: form.id,
        name: "Rediriger si score fort",
        operator: "score_gt",
        scoreGt: 7,
        redirectUrl: "https://calendly.com/demo/discovery",
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
