import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PricingCard({
  name,
  price,
  description,
  microcopy,
  features,
  highlighted,
}: {
  name: string;
  price: string;
  description: string;
  microcopy?: string;
  features: string[];
  highlighted?: boolean;
}) {
  return (
    <Card
      className={
        highlighted
          ? "relative scale-[1.02] overflow-hidden border-primary/20 bg-white shadow-[0_34px_85px_rgba(13,76,136,0.18)]"
          : "relative overflow-hidden border-slate-200/80 bg-white/92 shadow-[0_20px_48px_rgba(15,23,42,0.07)]"
      }
    >
      <div
        className={
          highlighted
            ? "absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,rgba(13,76,136,0.14),transparent_70%)]"
            : "absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(248,250,252,0.9),transparent)]"
        }
      />
      <CardHeader className="relative space-y-3 p-7">
        {highlighted ? (
          <div className="mb-3 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow-[0_10px_22px_rgba(13,76,136,0.22)]">
            Le plus populaire
          </div>
        ) : null}
        <CardTitle className="text-xl text-slate-950">{name}</CardTitle>
        <div className="border-b border-slate-200/80 pb-5">
          <p className="text-4xl font-semibold tracking-tight text-slate-950">{price}</p>
          <p className="mt-2 max-w-sm text-sm leading-7 text-slate-600">{description}</p>
        </div>
        {microcopy ? <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">{microcopy}</p> : null}
      </CardHeader>
      <CardContent className="space-y-6 p-7 pt-0">
        <div className="space-y-3.5">
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-3 border-b border-slate-100 pb-3.5 text-sm text-slate-700 last:border-b-0 last:pb-0">
              <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                <Check className="h-3.5 w-3.5 text-accent" />
              </span>
              <span className="leading-6">{feature}</span>
            </div>
          ))}
        </div>
        <Button asChild className="mt-2 w-full">
          <Link href="/sign-up">Choisir {name}</Link>
        </Button>
        <p className="text-center text-xs text-muted-foreground">Sans engagement. Upgrade a tout moment.</p>
      </CardContent>
    </Card>
  );
}
