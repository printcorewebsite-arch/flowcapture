import Link from "next/link";
import { ArrowRight, CheckCircle2, LineChart, Sparkles, Wallet } from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { PricingCard } from "@/components/marketing/pricing-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { businessPositioning } from "@/lib/content";

const testimonials = [
  {
    quote: "On a remplace trois outils et coupe de 40% le temps perdu avec des leads hors cible.",
    name: "Sophie Martin",
    role: "Fondatrice, Studio Growth Ops",
  },
  {
    quote: "Le tunnel formulaire + Calendly nous apporte des appels beaucoup mieux qualifies.",
    name: "Nicolas Perez",
    role: "Consultant acquisition B2B",
  },
  {
    quote: "Le paiement en sortie de formulaire nous a aide a facturer les audits sans friction.",
    name: "Camille Bernard",
    role: "Agence no-code",
  },
];

const faqs = [
  {
    q: "A qui s adresse FlowCapture ?",
    a: "Aux independants, agences et services B2B qui veulent transformer une prise de contact en tunnel de qualification, appel ou paiement.",
  },
  {
    q: "Faut-il remplacer Calendly ?",
    a: "Non. Le MVP s integre d abord avec un lien Calendly, ce qui reduit la friction d adoption.",
  },
  {
    q: "Peut-on vendre un audit ou un acompte ?",
    a: "Oui. Vous pouvez demander un paiement Stripe Checkout apres la soumission pour reserver ou demarrer.",
  },
  {
    q: "Le produit est-il adapte au mobile ?",
    a: "Oui. Les formulaires publics et la landing sont concus mobile-first.",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNavbar />
      <main>
        <section className="relative overflow-hidden bg-hero-glow">
          <div className="grid-bg absolute inset-0 opacity-50" />
          <div className="container relative py-20 md:py-28">
            <div className="mx-auto max-w-4xl text-center">
              <Badge className="bg-white">Angle: formulaire qui vend</Badge>
              <h1 className="mt-6 text-balance text-5xl font-semibold tracking-tight md:text-7xl">
                {businessPositioning.headline}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                {businessPositioning.subheadline}
              </p>
              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/sign-up">
                    Creer mon tunnel
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/f/audit-growth-call">Voir le formulaire demo</Link>
                </Button>
              </div>
              <div className="mt-14 grid gap-4 text-left md:grid-cols-3">
                {businessPositioning.benefits.map((benefit) => (
                  <Card key={benefit} className="bg-white/95">
                    <CardContent className="flex items-start gap-3 p-6">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-accent" />
                      <p className="text-sm">{benefit}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="problem" className="container py-20">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Probleme</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight">La plupart des formulaires capturent un contact. Ils ne convertissent pas.</h2>
            </div>
            <div className="grid gap-4">
              {businessPositioning.whyNow.map((item) => (
                <Card key={item}>
                  <CardContent className="p-6 text-muted-foreground">{item}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="product" className="container py-20">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="overflow-hidden bg-[#fffdf9]">
              <CardContent className="p-0">
                <div className="grid gap-6 p-8 md:grid-cols-2">
                  <div className="rounded-[28px] bg-white p-6">
                    <p className="text-sm text-muted-foreground">Form builder</p>
                    <div className="mt-4 space-y-4">
                      <div className="rounded-2xl border p-4">
                        <p className="font-medium">Question 1</p>
                        <p className="text-sm text-muted-foreground">Nom + email + contexte</p>
                      </div>
                      <div className="rounded-2xl border p-4">
                        <p className="font-medium">Question 2</p>
                        <p className="text-sm text-muted-foreground">Budget + urgence + qualification</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-[28px] bg-primary p-6 text-white">
                    <p className="text-sm text-white/70">Automation</p>
                    <div className="mt-4 space-y-4">
                      <div className="rounded-2xl bg-white/10 p-4">
                        <p className="font-medium">Si score &gt; 7</p>
                        <p className="text-sm text-white/80">Rediriger vers Calendly</p>
                      </div>
                      <div className="rounded-2xl bg-white/10 p-4">
                        <p className="font-medium">Si budget eleve</p>
                        <p className="text-sm text-white/80">Ajouter un tag et proposer le paiement</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <Sparkles className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h3 className="font-semibold">Builder multi-etapes</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Creez des parcours premium avec etapes, champs requis, score et logique conditionnelle simple.</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <LineChart className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h3 className="font-semibold">Qualification commerciale</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Taguez et filtrez les submissions pour prioriser les leads a fort potentiel.</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <Wallet className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h3 className="font-semibold">Call ou paiement</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Poussez les leads qualifies vers un rendez-vous ou un paiement Stripe sans friction.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="container py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name}>
                <CardContent className="p-6">
                  <p className="text-lg">“{testimonial.quote}”</p>
                  <p className="mt-6 font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="pricing" className="container py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Pricing</p>
            <h2 className="mt-4 text-4xl font-semibold">Pricing simple pour vendre vite et monter en gamme.</h2>
            <p className="mt-4 text-muted-foreground">Free pour tester. Pro pour convertir. Business pour les agences et equipes avec plus de volume.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <PricingCard
              name="Free"
              price="0 EUR"
              description="Pour lancer un premier tunnel simple."
              features={["1 formulaire", "20 reponses / mois", "Branding visible", "Lien Calendly"]}
            />
            <PricingCard
              name="Pro"
              price="49 EUR"
              description="Pour independants premium et consultants."
              features={["10 formulaires", "500 reponses / mois", "Logique conditionnelle", "CSV + Stripe + suppression branding"]}
              highlighted
            />
            <PricingCard
              name="Business"
              price="149 EUR"
              description="Pour agences, cabinets et equipes de vente."
              features={["50 formulaires", "5000 reponses / mois", "Membres equipe", "Support prioritaire", "Analytics prets"]}
            />
          </div>
        </section>

        <section id="faq" className="container py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-4xl font-semibold">FAQ</h2>
            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <Card key={faq.q}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold">{faq.q}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="container py-20">
          <Card className="overflow-hidden bg-primary text-white">
            <CardContent className="flex flex-col items-start justify-between gap-8 p-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.2em] text-white/70">Offre</p>
                <h2 className="mt-3 text-4xl font-semibold">{businessPositioning.offer}</h2>
              </div>
              <Button className="bg-white text-primary hover:bg-white/90" size="lg" asChild>
                <Link href="/sign-up">Creer mon workspace</Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
