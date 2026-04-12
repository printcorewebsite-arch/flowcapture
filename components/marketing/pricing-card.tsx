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
    <Card className={highlighted ? "relative border-primary bg-white shadow-soft" : "bg-white/90"}>
      <CardHeader>
        {highlighted ? (
          <div className="mb-3 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
            Le plus populaire
          </div>
        ) : null}
        <CardTitle>{name}</CardTitle>
        <p className="text-4xl font-semibold">{price}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
        {microcopy ? <p className="text-xs font-medium text-primary">{microcopy}</p> : null}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-3 text-sm">
              <Check className="mt-0.5 h-4 w-4 text-accent" />
              <span>{feature}</span>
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
