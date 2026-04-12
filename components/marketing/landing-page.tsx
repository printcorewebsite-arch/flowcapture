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
    <div className="relative overflow-hidden rounded-[38px] border border-slate-200/90 bg-white shadow-[0_40px_110px_rgba(15,23,42,0.13)]">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-[#f5e7cf] via-[#f8f1e7] to-[#d8eadf]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,76,136,0.06),transparent_32%)]" />
      <div className="absolute -right-10 top-20 h-28 w-28 rounded-full bg-[rgba(13,76,136,0.08)] blur-3xl" />
      <div className="absolute -left-10 bottom-16 h-28 w-28 rounded-full bg-[rgba(16,185,129,0.08)] blur-3xl" />
      <div className="relative p-5 sm:p-7">
        <div className="flex items-center justify-between rounded-[28px] border border-slate-200/80 bg-[#fffdf9] px-4 py-3 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Tunnel live</p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-950">Audit croissance B2B</h3>
          </div>
          <Badge className="bg-emerald-100 text-emerald-900">Publie</Badge>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[30px] border border-slate-200/80 bg-slate-50/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-5">
            <p className="text-sm font-semibold text-slate-900">Formulaire</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.045)]">
                <p className="text-sm font-medium text-slate-800">Votre nom</p>
                <div className="mt-3 h-10 rounded-xl border border-slate-200/80 bg-slate-50" />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.045)]">
                <p className="text-sm font-medium text-slate-800">Email pro</p>
                <div className="mt-3 h-10 rounded-xl border border-slate-200/80 bg-slate-50" />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.045)]">
                <p className="text-sm font-medium text-slate-800">Budget disponible</p>
                <div className="mt-3 grid gap-2">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs text-slate-700">1000 - 3000 EUR</div>
                  <div className="rounded-xl border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-medium text-primary">3000 - 10000 EUR</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[30px] bg-primary p-5 text-white shadow-[0_28px_60px_rgba(13,76,136,0.28)] sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Qualification</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-xs text-white/70">Score</p>
                  <p className="mt-2 text-3xl font-semibold">9/10</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-xs text-white/70">Tag</p>
                  <p className="mt-2 text-lg font-semibold">budget-fit</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-xs text-white/70">Action</p>
                  <p className="mt-2 text-lg font-semibold">Calendly</p>
                </div>
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200/80 bg-[#fffdf9] p-5 shadow-[0_20px_45px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Dashboard leads</p>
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
                  <div key={lead.name} className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{lead.name}</p>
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
    <div className="min-h-screen bg-[#fcfaf7] text-slate-950">
      <MarketingNavbar />
      <main>
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-[radial-gradient(circle_at_top,#f7ead2_0%,#fcfaf7_48%,#fcfaf7_100%)]">
          <div className="grid-bg absolute inset-0 opacity-30" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(13,76,136,0.09),transparent_24%),radial-gradient(circle_at_85%_18%,rgba(16,185,129,0.09),transparent_22%)]" />
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-white/70 to-transparent" />
          <div className="container relative section-shell pt-14 md:pt-20">
            <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
              <div className="relative max-w-[560px] text-center lg:text-left">
                <div className="absolute -left-8 top-4 hidden h-20 w-20 rounded-full border border-white/70 bg-white/45 blur-2xl lg:block" />
                <Badge className="border border-white/70 bg-white/92 px-4 py-1.5 text-slate-700 shadow-[0_12px_26px_rgba(15,23,42,0.05)]">
                  Pour freelancers, consultants et agences
                </Badge>
                <h1 className="mt-7 text-balance text-[2.85rem] font-semibold tracking-[-0.04em] text-slate-950 sm:text-[3.5rem] md:text-[4.35rem] md:leading-[0.97]">
                  Creez des formulaires qui convertissent en clients
                </h1>
                <p className="mt-6 max-w-[52ch] text-lg leading-8 text-slate-600 md:text-[1.3rem] md:leading-9">
                  Creez un tunnel simple: formulaire, qualification automatique, redirection vers un appel ou paiement Stripe.
                  Moins d allers-retours, plus de prospects qui avancent.
                </p>
                <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center lg:justify-start">
                  <Button size="lg" className="min-w-[250px]" asChild>
                    <Link href="/sign-up">
                      Creer mon tunnel gratuitement
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="min-w-[190px]" asChild>
                    <Link href="/f/audit-growth-call">Voir une demo</Link>
                  </Button>
                </div>
                <div className="mt-9 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground lg:justify-start">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/92 px-3.5 py-2.5 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Lance en moins d une heure
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/92 px-3.5 py-2.5 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Leads mieux qualifies
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/92 px-3.5 py-2.5 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Stripe integre
                  </span>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[720px] lg:max-w-none">
                <div className="absolute inset-0 scale-[1.02] rounded-[40px] bg-white/55 blur-2xl" />
                <div className="absolute -right-4 top-10 hidden rounded-full border border-white/70 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-[0_14px_30px_rgba(15,23,42,0.08)] lg:inline-flex">
                  Qualification auto
                </div>
                <div className="absolute -left-6 bottom-10 hidden rounded-full border border-white/70 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-[0_14px_30px_rgba(15,23,42,0.08)] lg:inline-flex">
                  Paiement integre
                </div>
                <div className="relative">
                  <ProductPreview />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="proof" className="container section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Preuve</p>
              <h2 className="section-heading mt-4 max-w-lg">
                Plus de bons leads. Moins de temps perdu.
              </h2>
              <div className="mt-7 space-y-4">
                {useCases.map((useCase) => (
                  <div key={useCase} className="flex items-center gap-3 text-sm leading-7 text-slate-600">
                    <BadgeCheck className="h-4 w-4 text-primary" />
                    <span>{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                {proofStats.map((stat) => (
                  <Card key={stat.label} className="border-slate-200/80 bg-white/95 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
                    <CardContent className="p-6">
                      <p className="text-4xl font-semibold tracking-tight text-slate-950">{stat.value}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <Card key={testimonial.name} className="border-slate-200/80 bg-white/95 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
                    <CardContent className="p-6">
                      <p className="text-sm leading-7 text-slate-700">“{testimonial.quote}”</p>
                      <p className="mt-5 font-semibold text-slate-950">{testimonial.name}</p>
                      <p className="text-xs uppercase tracking-[0.14em] text-slate-500">{testimonial.role}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="container section-shell">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Comment ca marche</p>
            <h2 className="section-heading mt-4">
              En 4 etapes, de la demande au client.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Card key={step.title} className="border-slate-200/80 bg-white/95 shadow-[0_20px_45px_rgba(15,23,42,0.06)]">
                  <CardContent className="p-7">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-accent">0{index + 1}</span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/5">
                        <Icon className="h-5 w-5 text-primary" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-xl font-semibold tracking-tight text-slate-950">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="difference" className="container section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Pourquoi c est different</p>
              <h2 className="section-heading mt-4 max-w-lg">
                Typeform collecte. FlowCapture convertit.
              </h2>
              <p className="section-copy mt-5 max-w-xl">
                Ici, le formulaire n est qu un debut. Le vrai job, c est qualifier, orienter et faire avancer le prospect.
              </p>
            </div>
            <Card className="border-slate-200/80 bg-white/95 shadow-[0_22px_50px_rgba(15,23,42,0.06)]">
              <CardContent className="p-7">
                <div className="space-y-4">
                  {differences.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/5">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      </span>
                      <p className="text-sm leading-7 text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="demo" className="container section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Demo produit</p>
            <h2 className="section-heading mt-4">
              Voyez exactement ce que vos prospects verront.
            </h2>
            <p className="section-copy mt-5">
              Formulaire, qualification, dashboard et paiement. Tout est visible en un coup d oeil.
            </p>
          </div>
          <div className="mt-12">
            <ProductPreview />
          </div>
          <div className="mt-9 flex justify-center">
            <Button asChild size="lg" className="min-w-[180px]">
              <Link href="/f/audit-growth-call">
                Voir une demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <section id="pricing" className="container section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Pricing</p>
            <h2 className="section-heading mt-4">
              Commencez gratuitement. Passez payant quand ca convertit.
            </h2>
            <p className="section-copy mt-5">
              Testez sans risque, gardez ce qui rapporte, upgradez quand vous avez plus de volume.
            </p>
          </div>
          <div className="relative mt-12">
            <div className="absolute inset-0 hidden rounded-[40px] bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(248,250,252,0.35))] lg:block" />
            <div className="grid-bg-soft absolute inset-0 hidden rounded-[40px] opacity-60 lg:block" />
            <div className="relative grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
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
          </div>
        </section>

        <section id="final-cta" className="container section-shell pt-8">
          <Card className="overflow-hidden border-0 bg-primary text-white shadow-[0_30px_80px_rgba(13,76,136,0.25)]">
            <CardContent className="flex flex-col items-start justify-between gap-8 p-8 sm:p-10 md:flex-row md:items-center md:p-12">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.2em] text-white/70">Derniere etape</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Pret a transformer vos leads en clients ?</h2>
                <p className="mt-4 max-w-xl text-base leading-8 text-white/80">
                  Lancez votre tunnel aujourd hui, testez gratuitement et remplacez enfin les formulaires qui ne vendent pas.
                </p>
              </div>
              <Button className="min-w-[250px] bg-white text-primary shadow-[0_18px_38px_rgba(255,255,255,0.18)] hover:bg-white/92" size="lg" asChild>
                <Link href="/sign-up">Creer mon compte gratuitement</Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
