import Link from "next/link";
import { BarChart3, ExternalLink, FileStack, Plus, Target } from "lucide-react";
import { SubmissionTable } from "@/components/forms/submission-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentWorkspace } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { getPlanConfig } from "@/lib/plans";

function statusLabel(status: string) {
  if (status === "PUBLISHED") return "Publie";
  if (status === "DRAFT") return "Brouillon";
  if (status === "ARCHIVED") return "Archive";
  return status;
}

export default async function DashboardPage() {
  const workspace = await getCurrentWorkspace();

  const [forms, submissions] = await Promise.all([
    prisma.form.findMany({
      where: { workspaceId: workspace.id },
      orderBy: { updatedAt: "desc" },
      include: {
        submissions: true,
      },
    }),
    prisma.submission.findMany({
      where: {
        form: {
          workspaceId: workspace.id,
        },
      },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ]);

  const qualifiedCount = submissions.filter((submission) => submission.isQualified).length;
  const plan = getPlanConfig(workspace.plan as "FREE" | "PRO" | "BUSINESS");

  return (
    <div className="space-y-6 py-2">
      <div className="flex flex-col justify-between gap-4 rounded-[32px] border bg-white p-8 shadow-soft lg:flex-row lg:items-center">
        <div>
          <p className="text-sm text-muted-foreground">Workspace</p>
          <h1 className="mt-2 text-4xl font-semibold">{workspace.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <Badge>{plan.name}</Badge>
            <p className="text-sm text-muted-foreground">{forms.length} formulaires actifs dans votre tunnel de capture</p>
          </div>
        </div>
        <div className="flex gap-3">
          {forms.length === 0 ? (
            <Button variant="outline" asChild>
              <Link href="/onboarding">Templates rapides</Link>
            </Button>
          ) : null}
          <Button asChild>
            <Link href="/dashboard/forms/new">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau formulaire
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-2xl bg-secondary p-3">
              <FileStack className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Leads recus</p>
              <p className="text-3xl font-semibold">{submissions.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-2xl bg-secondary p-3">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Leads qualifies</p>
              <p className="text-3xl font-semibold">{qualifiedCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-2xl bg-secondary p-3">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quota mensuel</p>
              <p className="text-3xl font-semibold">{plan.submissionLimit}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Vos formulaires</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {forms.length === 0 ? (
              <div className="rounded-[24px] border border-dashed p-8 text-center">
                <p className="text-lg font-semibold">Creez votre premier formulaire</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Lancez un premier tunnel simple pour commencer a capter, qualifier et convertir vos leads.
                </p>
                <Button className="mt-5" asChild>
                  <Link href="/onboarding">Creer mon premier formulaire</Link>
                </Button>
              </div>
            ) : (
              forms.map((form) => (
                <div key={form.id} className="flex flex-col justify-between gap-4 rounded-[24px] border p-5 md:flex-row md:items-center">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{form.title}</h3>
                      <Badge className={form.status === "PUBLISHED" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}>
                        {statusLabel(form.status)}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{form.description}</p>
                    <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{form.submissions.length} reponses</span>
                      <Link href={`/f/${form.slug}`} className="inline-flex items-center gap-1 font-medium text-primary">
                        Voir la page publique
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" asChild>
                      <Link href={`/dashboard/forms/${form.id}/submissions`}>Leads</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href={`/dashboard/forms/${form.id}/edit`}>Editer</Link>
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <SubmissionTable submissions={submissions} />
      </div>
    </div>
  );
}
