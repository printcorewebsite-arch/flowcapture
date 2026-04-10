import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function escapeCsv(value: unknown) {
  const stringValue = Array.isArray(value) ? value.join(", ") : String(value ?? "");
  return `"${stringValue.replace(/"/g, '""')}"`;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ formId: string }> },
) {
  const { formId } = await params;
  const user = await requireUser();

  if (!user?.workspaceId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const form = await prisma.form.findUnique({
    where: { id: formId },
    include: {
      submissions: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!form || form.workspaceId !== user.workspaceId) {
    return new Response("Not found", { status: 404 });
  }

  const headers = ["leadName", "leadEmail", "leadPhone", "score", "isQualified", "createdAt", "answers"];
  const rows = form.submissions.map((submission) =>
    [
      submission.leadName,
      submission.leadEmail,
      submission.leadPhone,
      submission.score,
      submission.isQualified,
      submission.createdAt.toISOString(),
      submission.answers,
    ]
      .map(escapeCsv)
      .join(","),
  );

  const csv = [headers.join(","), ...rows].join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${form.slug}-submissions.csv"`,
    },
  });
}
