import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PricingCard({
  name,
  price,
  description,
  features,
  highlighted,
}: {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}) {
  return (
    <Card className={highlighted ? "border-primary bg-white" : "bg-white/90"}>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <p className="text-4xl font-semibold">{price}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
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
      </CardContent>
    </Card>
  );
}
