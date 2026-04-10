import { notFound } from "next/navigation";
import Link from "next/link";
import { SubmissionTable } from "@/components/forms/submission-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentWorkspace } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export default async function FormSubmissionsPage({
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
      submissions: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!form) {
    notFound();
  }

  return (
    <div className="space-y-6 py-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{form.title}</CardTitle>
          <p className="text-sm text-muted-foreground">Toutes les soumissions de ce formulaire.</p>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <Button variant="outline" asChild>
              <Link href={`/api/forms/${form.id}/export`}>Exporter en CSV</Link>
            </Button>
          </div>
          <SubmissionTable submissions={form.submissions} formId={form.id} />
        </CardContent>
      </Card>
    </div>
  );
}
