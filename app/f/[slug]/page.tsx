import { notFound } from "next/navigation";
import { ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import { PublicForm } from "@/components/forms/public-form";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/prisma";

export default async function PublicFormPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const form = await prisma.form.findUnique({
    where: { slug },
    include: {
      fields: {
        orderBy: [{ step: "asc" }, { position: "asc" }],
      },
    },
  });

  if (!form || form.status !== "PUBLISHED") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#fcfaf7]">
      <div className="container grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div className="space-y-6">
          <Badge>FlowCapture public page</Badge>
          <h1 className="text-5xl font-semibold tracking-tight">{form.title}</h1>
          <p className="max-w-xl text-lg text-muted-foreground">{form.description}</p>
          <div className="space-y-4 rounded-[32px] border bg-white p-6 shadow-soft">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-1 h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Qualification intelligente</p>
                <p className="text-sm text-muted-foreground">Chaque reponse peut influencer le score et la suite du parcours.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Capture propre et rassurante</p>
                <p className="text-sm text-muted-foreground">Experience mobile-first, message final personnalise et redirection contextuelle.</p>
              </div>
            </div>
            {form.calendlyUrl ? (
              <a href={form.calendlyUrl} className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                Calendly configure
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        <PublicForm form={form} />
      </div>
    </div>
  );
}
