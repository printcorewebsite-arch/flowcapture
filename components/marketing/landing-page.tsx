import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Filter,
  MousePointerClick,
  Sparkles,
} from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { PricingCard } from "@/components/marketing/pricing-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const proofStats = [
  { value: "+32%", label: "de leads qualifies en moyenne" },
  { value: "2x", label: "plus de calls reserves sur les bons profils" },
  { value: "-6h", label: "de relances manuelles par semaine" },
];

const steps = [
  {
    title: "Creez votre formulaire",
    description: "Choisissez les questions utiles, pas un formulaire fourre-tout.",
    icon: MousePointerClick,
  },
  {
    title: "Qualifiez les bons leads",
    description: "Score, tags et champs cles pour filtrer les demandes serieuses.",
    icon: Filter,
  },
  {
    title: "Redirigez intelligemment",
    description: "Les bons profils vont vers Calendly, les autres vers la bonne suite.",
    icon: Sparkles,
  },
  {
    title: "Convertissez en client",
    description: "Faites reserver un appel ou payer des la fin du formulaire.",
    icon: CreditCard,
  },
];

const differences = [
  "Recuperez moins de curieux et plus de prospects prets a acheter.",
  "Qualifiez automatiquement chaque lead au lieu de relire chaque reponse a la main.",
  "Envoyez les meilleurs profils vers un call et les autres vers la bonne suite.",
  "Vendez un audit, un acompte ou un demarrage avec Stripe des la fin du formulaire.",
  "Pilotez tout depuis un tunnel complet, pas juste un formulaire de plus.",
];

const testimonials = [
  {
    quote: "On ne perd plus nos meilleurs prospects dans un formulaire passif. Les appels arrivent deja qualifies.",
    name: "Sophie Martin",
    role: "Consultante acquisition",
  },
  {
    quote: "On a remplace Typeform + Calendly + relances manuelles par un tunnel qui vend vraiment.",
    name: "Nicolas Perez",
    role: "Fondateur, agence B2B",
  },
  {
    quote: "Le paiement a la sortie du formulaire nous a permis de vendre nos audits sans friction.",
    name: "Camille Bernard",
    role: "Freelance no-code",
  },
];

const useCases = [
  "Freelance: filtrer les prospects avant le call",
  "Agence: standardiser le brief entrant",
  "Consultant: vendre un audit avant l appel",
];

function ProductPreview() {
  return (
    <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-soft">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-[#f5e7cf] via-[#f8f1e7] to-[#d8eadf]" />
      <div className="relative p-5 sm:p-6">
        <div className="flex items-center justify-between rounded-[28px] border bg-[#fffdf9] px-4 py-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Tunnel live</p>
            <h3 className="mt-1 text-lg font-semibold">Audit croissance B2B</h3>
          </div>
          <Badge className="bg-emerald-100 text-emerald-900">Publie</Badge>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[28px] border bg-slate-50 p-4">
            <p className="text-sm font-semibold">Formulaire</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border bg-white p-4">
                <p className="text-sm font-medium">Votre nom</p>
                <div className="mt-3 h-10 rounded-xl border bg-slate-50" />
              </div>
              <div className="rounded-2xl border bg-white p-4">
                <p className="text-sm font-medium">Email pro</p>
                <div className="mt-3 h-10 rounded-xl border bg-slate-50" />
              </div>
              <div className="rounded-2xl border bg-white p-4">
                <p className="text-sm font-medium">Budget disponible</p>
                <div className="mt-3 grid gap-2">
                  <div className="rounded-xl border bg-slate-50 px-3 py-2 text-xs">1000 - 3000 EUR</div>
                  <div className="rounded-xl border border-primary bg-primary/5 px-3 py-2 text-xs font-medium text-primary">3000 - 10000 EUR</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[28px] bg-primary p-5 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Qualification</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-white/70">Score</p>
                  <p className="mt-2 text-3xl font-semibold">9/10</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-white/70">Tag</p>
                  <p className="mt-2 text-lg font-semibold">budget-fit</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-white/70">Action</p>
                  <p className="mt-2 text-lg font-semibold">Calendly</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border bg-[#fffdf9] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">Dashboard leads</p>
                  <p className="text-sm text-muted-foreground">Vue simple pour traiter vite</p>
                </div>
                <Badge className="bg-slate-100 text-slate-700">3 nouveaux</Badge>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  { name: "Claire Dupont", status: "Qualifie", value: "Paiement propose" },
                  { name: "Thomas Leroy", status: "A rappeler", value: "Call recommande" },
                  { name: "Julie Martin", status: "Nouveau", value: "Formulaire recu" },
                ].map((lead) => (
                  <div key={lead.name} className="flex items-center justify-between rounded-2xl border bg-white px-4 py-3">
                    <div>
                      <p className="text-sm font-medium">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.value}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                      {lead.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fcfaf7]">
      <MarketingNavbar />
      <main>
        <section className="relative overflow-hidden border-b border-slate-200 bg-[radial-gradient(circle_at_top,#f7ead2_0%,#fcfaf7_48%,#fcfaf7_100%)]">
          <div className="grid-bg absolute inset-0 opacity-40" />
          <div className="container relative py-16 md:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="max-w-xl">
                <Badge className="bg-white text-slate-700">Pour freelancers, consultants et agences</Badge>
                <h1 className="mt-5 text-balance text-5xl font-semibold tracking-tight md:text-6xl">
                  Creez des formulaires qui convertissent en clients
                </h1>
                <p className="mt-5 text-lg text-muted-foreground md:text-xl">
                  Creez un tunnel simple: formulaire, qualification automatique, redirection vers un appel ou paiement Stripe.
                  Moins d allers-retours, plus de prospects qui avancent.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/sign-up">
                      Creer mon tunnel gratuitement
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="/f/audit-growth-call">Voir une demo</Link>
                  </Button>
                </div>
                <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Lance en moins d une heure
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Leads mieux qualifies
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Stripe integre
                  </span>
                </div>
              </div>
              <ProductPreview />
            </div>
          </div>
        </section>

        <section id="proof" className="container py-16">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Preuve</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight">
                Plus de bons leads. Moins de temps perdu.
              </h2>
              <div className="mt-6 space-y-3">
                {useCases.map((useCase) => (
                  <div key={useCase} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <BadgeCheck className="h-4 w-4 text-primary" />
                    <span>{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                {proofStats.map((stat) => (
                  <Card key={stat.label} className="bg-white">
                    <CardContent className="p-6">
                      <p className="text-4xl font-semibold tracking-tight">{stat.value}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <Card key={testimonial.name} className="bg-white">
                    <CardContent className="p-5">
                      <p className="text-sm leading-relaxed">“{testimonial.quote}”</p>
                      <p className="mt-4 font-semibold">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="container py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Comment ca marche</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight">
              En 4 etapes, de la demande au client.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Card key={step.title} className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-accent">0{index + 1}</span>
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="difference" className="container py-16">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Pourquoi c est different</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight">
                Typeform collecte. FlowCapture convertit.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Ici, le formulaire n est qu un debut. Le vrai job, c est qualifier, orienter et faire avancer le prospect.
              </p>
            </div>
            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {differences.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" />
                      <p className="text-sm text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="demo" className="container py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Demo produit</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight">
              Voyez exactement ce que vos prospects verront.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Formulaire, qualification, dashboard et paiement. Tout est visible en un coup d oeil.
            </p>
          </div>
          <div className="mt-10">
            <ProductPreview />
          </div>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/f/audit-growth-call">
                Voir une demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <section id="pricing" className="container py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Pricing</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight">
              Commencez gratuitement. Passez payant quand ca convertit.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Testez sans risque, gardez ce qui rapporte, upgradez quand vous avez plus de volume.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <PricingCard
              name="Free"
              price="0 EUR"
              description="Pour tester votre premier tunnel de capture."
              microcopy="Ideal pour valider votre offre"
              features={["1 formulaire", "20 reponses / mois", "Branding visible", "Lien Calendly"]}
            />
            <PricingCard
              name="Pro"
              price="49 EUR"
              description="Pour freelancers, consultants et independants qui veulent vendre plus vite."
              microcopy="Le meilleur ratio simplicite / revenu"
              features={[
                "10 formulaires",
                "500 reponses / mois",
                "Qualification et logique conditionnelle",
                "Export CSV",
                "Stripe integre",
                "Suppression du branding",
              ]}
              highlighted
            />
            <PricingCard
              name="Business"
              price="149 EUR"
              description="Pour agences et equipes qui traitent plus de leads et plus de volume."
              microcopy="Pour industrialiser votre acquisition"
              features={[
                "50 formulaires",
                "5000 reponses / mois",
                "Membres equipe",
                "Priorite support",
                "Analytics prets",
              ]}
            />
          </div>
        </section>

        <section id="final-cta" className="container py-16">
          <Card className="overflow-hidden border-0 bg-primary text-white shadow-soft">
            <CardContent className="flex flex-col items-start justify-between gap-8 p-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.2em] text-white/70">Derniere etape</p>
                <h2 className="mt-3 text-4xl font-semibold">Pret a transformer vos leads en clients ?</h2>
                <p className="mt-4 text-white/80">
                  Lancez votre tunnel aujourd hui, testez gratuitement et remplacez enfin les formulaires qui ne vendent pas.
                </p>
              </div>
              <Button className="bg-white text-primary hover:bg-white/90" size="lg" asChild>
                <Link href="/sign-up">Creer mon compte gratuitement</Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
