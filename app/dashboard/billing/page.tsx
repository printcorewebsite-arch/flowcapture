import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentWorkspace } from "@/lib/data";
import { plans } from "@/lib/plans";

const errorMessages: Record<string, string> = {
  stripe_not_configured: "Stripe n est pas encore configure. Renseignez les cles et les price IDs.",
  missing_price: "Le price ID Stripe du plan selectionne est manquant.",
  no_customer: "Aucun client Stripe n est encore rattache a ce workspace.",
};

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; canceled?: string; error?: string }>;
}) {
  const params = await searchParams;
  const workspace = await getCurrentWorkspace();

  async function checkout(formData: FormData) {
    "use server";

    const plan = String(formData.get("plan") ?? "PRO");
    redirect(`/api/stripe/checkout?plan=${plan}&workspaceId=${workspace.id}`);
  }

  return (
    <div className="space-y-6 py-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Abonnement</CardTitle>
          <p className="text-sm text-muted-foreground">Plan actuel: {workspace.plan}</p>
          {workspace.stripeSubscriptionStatus ? (
            <p className="text-sm text-muted-foreground">Statut Stripe: {workspace.stripeSubscriptionStatus}</p>
          ) : null}
          {params.success ? <p className="text-sm text-emerald-700">Le checkout Stripe a bien ete complete.</p> : null}
          {params.canceled ? <p className="text-sm text-amber-700">Le checkout a ete annule.</p> : null}
          {params.error ? <p className="text-sm text-red-600">{errorMessages[params.error] ?? "Une erreur billing est survenue."}</p> : null}
        </CardHeader>
      </Card>

      {workspace.stripeCustomerId ? (
        <Card>
          <CardContent className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium">Gerer l abonnement</p>
              <p className="text-sm text-muted-foreground">Carte, facture, annulation et changements de plan via le portail Stripe.</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/api/stripe/portal">Ouvrir le portail Stripe</Link>
            </Button>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-3">
        {Object.entries(plans).map(([key, plan]) => (
          <Card key={key}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <p className="text-4xl font-semibold">{plan.monthlyPrice} EUR</p>
              <p className="text-sm text-muted-foreground">{plan.submissionLimit} reponses / mois</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm text-muted-foreground">
                {plan.features.map((feature) => (
                  <p key={feature}>{feature}</p>
                ))}
              </div>
              {key !== "FREE" ? (
                <form action={checkout}>
                  <input type="hidden" name="plan" value={key} />
                  <Button className="w-full" disabled={workspace.plan === key}>
                    {workspace.plan === key ? "Plan actif" : `Passer en ${plan.name}`}
                  </Button>
                </form>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
