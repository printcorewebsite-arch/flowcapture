import { getCurrentWorkspace } from "@/lib/data";
import { getPlanConfig } from "@/lib/plans";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default async function NewFormPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const workspace = await getCurrentWorkspace();
  const currentFormCount = await prisma.form.count({
    where: { workspaceId: workspace.id },
  });
  const plan = getPlanConfig(workspace.plan as "FREE" | "PRO" | "BUSINESS");

  return (
    <div className="mx-auto max-w-3xl py-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Creer un nouveau formulaire</CardTitle>
          <p className="text-sm text-muted-foreground">Commencez avec un tunnel simple, puis ajoutez scoring, redirections et paiement.</p>
          <p className="text-sm text-muted-foreground">
            Plan {plan.name}: {currentFormCount}/{plan.formLimit} formulaires utilises.
          </p>
        </CardHeader>
        <CardContent>
          {params.error ? <p className="mb-4 text-sm text-red-600">Impossible de creer le formulaire.</p> : null}
          <form action="/api/forms/new" method="post" className="space-y-5">
            <input type="hidden" name="workspaceId" value={workspace.id} />
            <div>
              <label className="mb-2 block text-sm font-medium">Titre</label>
              <Input name="title" placeholder="Ex: Audit acquisition + appel de cadrage" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Slug</label>
              <Input name="slug" placeholder="audit-acquisition" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Description</label>
              <Textarea name="description" placeholder="Expliquez en une phrase ce que le prospect va obtenir." />
            </div>
            <Button>Creer le formulaire</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
