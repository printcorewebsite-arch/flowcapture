import { redirect } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentWorkspace } from "@/lib/data";
import { getTemplatesForObjective, onboardingObjectives } from "@/lib/onboarding";
import { prisma } from "@/lib/prisma";

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ objective?: string; error?: string }>;
}) {
  const params = await searchParams;
  const workspace = await getCurrentWorkspace();
  const existingForms = await prisma.form.count({
    where: { workspaceId: workspace.id },
  });

  if (existingForms > 0) {
    redirect("/dashboard");
  }

  const selectedObjective = params.objective ?? "";
  const templates = getTemplatesForObjective(selectedObjective);

  return (
    <div className="mx-auto max-w-5xl py-8">
      <div className="rounded-[32px] border bg-white p-8 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Onboarding</p>
        <h1 className="mt-3 text-4xl font-semibold">Activez votre premier tunnel en moins d une minute.</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Choisissez votre objectif, partez d un template pret a l emploi et arrivez directement dans l editeur.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Etape 1 · Quel est votre objectif ?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingObjectives.map((objective) => (
              <Card key={objective.id} className={selectedObjective === objective.id ? "border-primary bg-primary/5" : "border"}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold">{objective.label}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{objective.description}</p>
                    </div>
                    <Button variant={selectedObjective === objective.id ? "default" : "outline"} asChild>
                      <a href={`/onboarding?objective=${objective.id}`}>{selectedObjective === objective.id ? "Choisi" : "Choisir"}</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Etape 2 · Choisissez un template</CardTitle>
            <p className="text-sm text-muted-foreground">Vous pourrez tout modifier ensuite dans l editeur.</p>
          </CardHeader>
          <CardContent>
            {!selectedObjective ? (
              <div className="rounded-[24px] border border-dashed p-8 text-center text-sm text-muted-foreground">
                Commencez par choisir votre objectif. On vous proposera ensuite les templates les plus adaptes.
              </div>
            ) : (
              <div className="space-y-4">
                {templates.map((template) => (
                  <form key={template.id} action="/api/onboarding/start" method="post">
                    <input type="hidden" name="objective" value={selectedObjective} />
                    <input type="hidden" name="templateId" value={template.id} />
                    <Card className="border">
                      <CardContent className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between">
                        <div>
                          <p className="font-semibold">{template.title}</p>
                          <p className="mt-2 text-sm text-muted-foreground">{template.description}</p>
                          <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                              Multi-etapes
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                              Champs pre-remplis
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                              Pret a personnaliser
                            </span>
                          </div>
                        </div>
                        <Button>
                          Utiliser ce template
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </form>
                ))}
                {params.error ? <p className="text-sm text-red-600">Impossible de lancer ce template. Reessayez.</p> : null}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
