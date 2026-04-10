import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentWorkspace } from "@/lib/data";
import { prisma } from "@/lib/prisma";

function prettifyKey(key: string, labels: Record<string, string>) {
  if (labels[key]) return labels[key];
  return key.replaceAll("_", " ");
}

export default async function SubmissionDetailPage({
  params,
}: {
  params: Promise<{ submissionId: string }>;
}) {
  const { submissionId } = await params;
  const workspace = await getCurrentWorkspace();

  const submission = await prisma.submission.findFirst({
    where: {
      id: submissionId,
      form: {
        workspaceId: workspace.id,
      },
    },
    include: {
      form: {
        include: {
          fields: true,
        },
      },
    },
  });

  if (!submission) {
    notFound();
  }

  const parsedAnswers = (() => {
    try {
      return JSON.parse(submission.answers) as Record<string, string | string[]>;
    } catch {
      return {};
    }
  })();
  const answers = Object.entries(parsedAnswers);
  const fieldLabels = Object.fromEntries(submission.form.fields.map((field) => [field.key, field.label]));

  return (
    <div className="space-y-6 py-2">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <CardTitle className="text-3xl">{submission.leadName ?? "Lead sans nom"}</CardTitle>
            <Badge className={submission.isQualified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}>
              {submission.isQualified ? "Qualifie" : "A revoir"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{submission.leadEmail}</p>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="rounded-[24px] bg-muted/60 p-5">
            <p className="text-sm text-muted-foreground">Formulaire</p>
            <p className="mt-1 font-semibold">{submission.form.title}</p>
            <p className="mt-4 text-sm text-muted-foreground">Score</p>
            <p className="mt-1 text-3xl font-semibold">{submission.score}</p>
            <p className="mt-4 text-sm text-muted-foreground">Date</p>
            <p className="mt-1 font-medium">{new Date(submission.createdAt).toLocaleString("fr-FR")}</p>
            <p className="mt-4 text-sm text-muted-foreground">Paiement</p>
            <p className="mt-1 font-medium">{submission.paymentStatus ?? "Non paye"}</p>
          </div>

          <div className="space-y-4">
            {answers.map(([key, value]) => (
              <div key={key} className="rounded-[24px] border p-5">
                <p className="text-sm text-muted-foreground">{prettifyKey(key, fieldLabels)}</p>
                <p className="mt-2 font-medium">{Array.isArray(value) ? value.join(", ") : String(value)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
