import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getCurrentWorkspace } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export default async function AllSubmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; qualified?: string }>;
}) {
  const workspace = await getCurrentWorkspace();
  const params = await searchParams;
  const q = params.q ?? "";
  const qualified = params.qualified === "true" ? true : params.qualified === "false" ? false : undefined;

  const submissions = await prisma.submission.findMany({
    where: {
      form: {
        workspaceId: workspace.id,
      },
      OR: q
        ? [
            { leadName: { contains: q } },
            { leadEmail: { contains: q } },
          ]
        : undefined,
      isQualified: qualified,
    },
    include: {
      form: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-6 py-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Tous les leads</CardTitle>
          <p className="text-sm text-muted-foreground">Recherchez, filtrez et ouvrez le detail d un lead.</p>
        </CardHeader>
        <CardContent>
          <form className="mb-6 grid gap-4 md:grid-cols-[1fr_180px_auto]">
            <Input name="q" defaultValue={q} placeholder="Rechercher un nom ou un email" />
            <select name="qualified" defaultValue={params.qualified ?? ""} className="h-11 rounded-2xl border bg-white px-4 text-sm">
              <option value="">Tous les leads</option>
              <option value="true">Qualifies</option>
              <option value="false">A revoir</option>
            </select>
            <button className="rounded-full bg-primary px-5 text-sm font-semibold text-white">Filtrer</button>
          </form>

          <div className="space-y-4">
            {submissions.length === 0 ? (
              <div className="rounded-[24px] border border-dashed p-8 text-center text-muted-foreground">
                Aucun lead pour l instant.
              </div>
            ) : (
              submissions.map((submission) => (
                <div key={submission.id} className="rounded-[24px] border p-5">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold">{submission.leadName ?? "Lead sans nom"}</h3>
                        <Badge className={submission.isQualified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}>
                          {submission.isQualified ? "Qualifie" : "A revoir"}
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{submission.leadEmail}</p>
                      <p className="mt-2 text-sm text-muted-foreground">Formulaire: {submission.form.title}</p>
                    </div>
                    <Link href={`/dashboard/submissions/${submission.id}`} className="font-medium text-primary">
                      Voir le detail
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
