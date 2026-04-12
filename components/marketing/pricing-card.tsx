import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PricingCard({
  name,
  price,
  description,
  decisionLabel,
  microcopy,
  features,
  highlighted,
}: {
  name: string;
  price: string;
  description: string;
  decisionLabel?: string;
  microcopy?: string;
  features: string[];
  highlighted?: boolean;
}) {
  return (
    <Card
      className={
        highlighted
          ? "flex h-full flex-col overflow-hidden border-primary/20 bg-white shadow-[0_24px_54px_rgba(13,76,136,0.12)] lg:-translate-y-2 hover:shadow-[0_28px_58px_rgba(13,76,136,0.14)]"
          : "flex h-full flex-col overflow-hidden border-slate-200/80 bg-white hover:shadow-[0_22px_44px_rgba(15,23,42,0.08)]"
      }
    >
      <CardHeader className="space-y-3 p-7">
        {highlighted ? (
          <div className="mb-3 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
            Le plus populaire
          </div>
        ) : null}
        <CardTitle className="text-xl text-slate-950">{name}</CardTitle>
        {decisionLabel ? <p className="text-sm font-medium text-slate-500">{decisionLabel}</p> : null}
        <div className="border-b border-slate-200/80 pb-5">
          <p className="text-4xl font-semibold tracking-tight text-slate-950">{price}</p>
          <p className="mt-2 max-w-sm text-sm leading-7 text-slate-600">{description}</p>
        </div>
        {microcopy ? <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">{microcopy}</p> : null}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-6 p-7 pt-0">
        <div className="space-y-3.5">
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-3 border-b border-slate-100 pb-3.5 text-sm text-slate-700 last:border-b-0 last:pb-0">
              <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50">
                <Check className="h-3.5 w-3.5 text-accent" />
              </span>
              <span className="leading-6">{feature}</span>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <Button asChild className="w-full">
            <Link href="/sign-up">Choisir {name}</Link>
          </Button>
          <p className="text-center text-xs text-muted-foreground">Sans engagement. Changement d’offre à tout moment.</p>
        </div>
      </CardContent>
    </Card>
  );
}
