import { notFound } from "next/navigation";
import { FormBuilder } from "@/components/forms/form-builder";
import { getCurrentWorkspace } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export default async function EditFormPage({
  params,
}: {
  params: Promise<{ formId: string }>;
}) {
  const { formId } = await params;
  const workspace = await getCurrentWorkspace();

  const form = await prisma.form.findFirst({
    where: {
      id: formId,
      workspaceId: workspace.id,
    },
    include: {
      fields: {
        orderBy: [{ step: "asc" }, { position: "asc" }],
      },
      rules: {
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  if (!form) {
    notFound();
  }

  return (
    <div className="space-y-6 py-2">
      <div className="rounded-[32px] border bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold">{form.title}</h1>
        <p className="mt-3 text-muted-foreground">Configurez le parcours, le scoring, la redirection et le passage vers l appel ou le paiement.</p>
      </div>
      <form action={`/api/forms/${formId}/update`} method="post">
        <FormBuilder form={form} />
      </form>
    </div>
  );
}
