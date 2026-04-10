import Link from "next/link";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import type { Submission } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SubmissionTable({
  submissions,
  formId,
}: {
  submissions: Submission[];
  formId?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Submissions recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-muted-foreground">
              <tr>
                <th className="pb-4">Lead</th>
                <th className="pb-4">Score</th>
                <th className="pb-4">Statut</th>
                <th className="pb-4">Date</th>
                <th className="pb-4">Detail</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((submission) => (
                <tr key={submission.id} className="border-t">
                  <td className="py-4">
                    <div className="font-medium">{submission.leadName ?? "Lead sans nom"}</div>
                    <div className="text-muted-foreground">{submission.leadEmail ?? "Email non renseigne"}</div>
                  </td>
                  <td className="py-4">{submission.score}</td>
                  <td className="py-4">
                    <Badge className={submission.isQualified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}>
                      {submission.isQualified ? "Qualifie" : "A revoir"}
                    </Badge>
                  </td>
                  <td className="py-4">{format(submission.createdAt, "d MMM yyyy", { locale: fr })}</td>
                  <td className="py-4">
                    <Link className="font-medium text-primary" href={`/dashboard/submissions/${submission.id}`}>
                      Voir
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
