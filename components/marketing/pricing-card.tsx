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
          ? "relative border-primary/30 bg-white shadow-[0_30px_70px_rgba(13,76,136,0.14)]"
          : "border-slate-200/80 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
      }
    >
      <CardHeader className="space-y-3 p-7">
        {highlighted ? (
          <div className="mb-3 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
            Le plus populaire
          </div>
        ) : null}
        <CardTitle className="text-xl text-slate-950">{name}</CardTitle>
        <p className="text-4xl font-semibold tracking-tight text-slate-950">{price}</p>
        <p className="max-w-sm text-sm leading-7 text-slate-600">{description}</p>
        {microcopy ? <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">{microcopy}</p> : null}
      </CardHeader>
      <CardContent className="space-y-6 p-7 pt-0">
        <div className="space-y-3.5">
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-3 text-sm text-slate-700">
              <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50">
                <Check className="h-3.5 w-3.5 text-accent" />
              </span>
              <span className="leading-6">{feature}</span>
            </div>
          ))}
        </div>
        <Button asChild className="w-full">
          <Link href="/sign-up">Choisir {name}</Link>
        </Button>
        <p className="text-center text-xs text-muted-foreground">Sans engagement. Upgrade a tout moment.</p>
      </CardContent>
    </Card>
  );
}
