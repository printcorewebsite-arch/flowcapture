import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Download,
  Filter,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { PricingCard } from "@/components/marketing/pricing-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const proofStats = [
  { value: "+32%", label: "de prospects qualifiés en moyenne" },
  { value: "2x", label: "plus d’appels réservés sur les bons profils" },
  { value: "-6h", label: "de relances manuelles par semaine" },
];

const steps = [
  {
    title: "Créez votre formulaire",
    description: "Choisissez les questions utiles, pas un formulaire fourre-tout.",
    icon: MousePointerClick,
  },
  {
    title: "Qualifiez les bons prospects",
    description: "Score, tags et champs clés pour filtrer les demandes sérieuses.",
    icon: Filter,
  },
  {
    title: "Redirigez intelligemment",
    description: "Les bons profils vont vers Calendly, les autres vers la bonne suite.",
    icon: Sparkles,
  },
  {
    title: "Convertissez en client",
    description: "Faites réserver un appel ou payer dès la fin du formulaire.",
    icon: CreditCard,
  },
];

const differences = [
  "Récupérez moins de curieux et plus de prospects prêts à acheter.",
  "Qualifiez automatiquement chaque prospect au lieu de relire chaque réponse à la main.",
  "Envoyez les meilleurs profils vers un appel et les autres vers la bonne suite.",
  "Vendez un audit, un acompte ou un démarrage avec Stripe dès la fin du formulaire.",
  "Pilotez tout depuis un tunnel complet, pas juste un formulaire de plus.",
];

const testimonials = [
  {
    quote: "On ne perd plus nos meilleurs prospects dans un formulaire passif. Les appels arrivent déjà qualifiés.",
    name: "Sophie Martin",
    role: "Consultante acquisition",
  },
  {
    quote: "On a remplacé Typeform + Calendly + relances manuelles par un tunnel qui vend vraiment.",
    name: "Nicolas Perez",
    role: "Fondateur, agence B2B",
  },
  {
    quote: "Le paiement à la sortie du formulaire nous a permis de vendre nos audits sans friction.",
    name: "Camille Bernard",
    role: "Freelance no-code",
  },
];

const useCases = [
  "Un freelance évite les clients non sérieux et ne perd plus de temps en appels inutiles.",
  "Une agence qualifie avant appel, cadre le besoin plus vite et réduit les allers-retours.",
  "Un consultant vend son audit avant même le premier échange et démarre avec des prospects engagés.",
];

const comparisonItems = [
  { tool: "Typeform", role: "collecte" },
  { tool: "Calendly", role: "prise de rendez-vous" },
  { tool: "FlowCapture", role: "qualification + redirection + paiement" },
];

const trustItems = [
  { label: "Stripe intégré", icon: CreditCard },
  { label: "Export CSV", icon: Download },
  { label: "Logique conditionnelle", icon: ShieldCheck },
];

function ProductPreview() {
  return (
    <div className="overflow-hidden rounded-[26px] border border-slate-200/90 bg-white shadow-[0_24px_56px_rgba(15,23,42,0.08)]">
      <div className="border-b border-slate-200/80 bg-[#f7f2ea] px-6 py-5">
        <div className="flex items-center justify-between rounded-[20px] border border-slate-200/80 bg-white px-5 py-4 shadow-[0_12px_28px_rgba(15,23,42,0.04)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Tunnel actif</p>
            <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-slate-950">Audit croissance B2B</h3>
          </div>
          <Badge className="border-0 bg-emerald-100 px-3 py-1 text-emerald-900 shadow-none">Publié</Badge>
        </div>
      </div>

      <div className="p-6">
        <div className="grid gap-4 md:grid-cols-[0.9fr_1.18fr_0.9fr] md:items-stretch">
          <div className="flex h-full min-h-[276px] flex-col justify-between rounded-[22px] border border-slate-200/70 bg-[#fcfbf8] px-5 py-6 shadow-[0_8px_18px_rgba(15,23,42,0.03)]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Étape 1</p>
              <p className="mt-2.5 text-[1.05rem] font-semibold tracking-tight text-slate-950">Formulaire</p>
            </div>
            <div className="space-y-3.5">
              <div className="rounded-2xl border border-slate-200/75 bg-white px-4 py-3.5 text-sm text-slate-700">Nom complet</div>
              <div className="rounded-2xl border border-slate-200/75 bg-white px-4 py-3.5 text-sm text-slate-700">Email professionnel</div>
              <div className="rounded-2xl border border-primary/10 bg-primary/[0.055] px-4 py-3.5 text-sm font-medium text-primary">Budget : 3 000 - 10 000 EUR</div>
            </div>
          </div>

          <div className="relative flex h-full min-h-[276px] flex-col justify-between rounded-[24px] bg-[linear-gradient(180deg,#0f5d9f_0%,#0b4f89_100%)] px-6 py-6 text-white shadow-[0_24px_44px_rgba(13,76,136,0.22)] ring-1 ring-white/10">
            <div className="absolute inset-x-8 top-0 h-px bg-white/20" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/54">Étape 2</p>
                <p className="mt-2.5 text-[1.12rem] font-semibold tracking-tight text-white">Qualification</p>
              </div>
              <span className="rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-white/82">Automatique</span>
            </div>
            <div className="mt-4 rounded-[22px] bg-white/11 px-5 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-[2px]">
              <div className="flex h-full items-center justify-between gap-4">
                <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                  <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-white/55">Score</p>
                  <p className="mt-3 text-[2.5rem] font-semibold leading-none tracking-tight text-white">9/10</p>
                </div>
                <div className="h-14 w-px bg-white/14" />
                <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                  <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-white/55">Profil</p>
                  <p className="mt-3 text-sm font-semibold leading-5 text-white">Budget validé</p>
                </div>
                <div className="h-14 w-px bg-white/14" />
                <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                  <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-white/55">Action</p>
                  <p className="mt-3 text-sm font-semibold leading-5 text-white">Appel conseillé</p>
                </div>
              </div>
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/10 px-4 py-3 text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/58">Décision</p>
              <p className="mt-2 text-sm font-semibold text-white">Prospect prêt à réserver un appel</p>
            </div>
          </div>

          <div className="flex h-full min-h-[276px] flex-col justify-between rounded-[22px] border border-slate-200/70 bg-white px-5 py-6 shadow-[0_8px_18px_rgba(15,23,42,0.03)]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Étape 3</p>
              <p className="mt-2.5 text-[1.05rem] font-semibold tracking-tight text-slate-950">Conversion</p>
            </div>
            <div className="space-y-3.5">
              <div className="rounded-2xl border border-slate-200/75 bg-[#fbfaf7] px-4 py-3.5">
                <p className="text-sm font-medium text-slate-900">Appel de cadrage</p>
                <p className="mt-1.5 text-xs text-slate-500">Redirection vers Calendly</p>
              </div>
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/95 px-4 py-3.5">
                <p className="text-sm font-medium text-emerald-900">Paiement d’audit</p>
                <p className="mt-1.5 text-xs text-emerald-700">Ouverture du paiement Stripe</p>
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
        <section className="border-b border-slate-200/80 bg-[linear-gradient(180deg,#f9f4ea_0%,#fcfaf7_44%,#fcfaf7_100%)]">
          <div className="container relative section-shell pt-14 md:pt-20">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.02fr)] lg:items-start lg:gap-10 xl:gap-12">
              <div className="mx-auto max-w-[560px] text-center lg:mx-0 lg:text-left">
                <Badge className="border border-slate-200 bg-white px-4 py-1.5 text-slate-700">
                  Pour freelances, agences et consultants qui vendent des services
                </Badge>
                <h1 className="mt-7 text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl md:text-6xl md:leading-[1.02]">
                  Transformez vos prospects en appels ou paiements automatiquement
                </h1>
                <p className="mt-6 max-w-[52ch] text-lg leading-8 text-slate-600 md:text-xl md:leading-9">
                  Filtrez les demandes sérieuses, envoyez les bons profils vers un appel et déclenchez un paiement quand il faut.
                </p>
                <p className="mt-3 text-lg font-medium text-slate-900">
                  Transformez plus de prospects en appels qualifiés sans perdre du temps.
                </p>
                <p className="mt-2 text-lg font-medium text-slate-900">
                  Moins de prospects inutiles. Plus de clients qualifiés.
                </p>
                <p className="mt-2 text-base font-medium text-slate-700">
                  Filtrez vos prospects et concentrez-vous uniquement sur ceux qui sont prêts à acheter.
                </p>
                <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
                  <Button size="lg" className="sm:min-w-[250px]" asChild>
                    <Link href="/sign-up">
                      Créer mon tunnel gratuitement
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="sm:min-w-[190px]" asChild>
                    <Link href="/f/audit-growth-call">Voir une démo</Link>
                  </Button>
                </div>
                <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-slate-600 lg:justify-start">
                  <span>Sans carte bancaire</span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span>Premier tunnel prêt en moins de 2 minutes</span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span>Aucune configuration complexe</span>
                </div>
                <p className="mt-3 text-sm font-medium text-slate-700">
                  Votre premier tunnel peut être en ligne aujourd’hui.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {proofStats.map((stat) => (
                    <div key={stat.label} className="rounded-[20px] border border-slate-200/90 bg-white px-4 py-4 text-left shadow-[0_10px_22px_rgba(15,23,42,0.04)]">
                      <p className="text-2xl font-semibold tracking-tight text-slate-950">{stat.value}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
                  {trustItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-sm text-slate-700 shadow-[0_6px_14px_rgba(15,23,42,0.03)]"
                      >
                        <Icon className="h-4 w-4 text-primary" />
                        {item.label}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="mx-auto flex w-full max-w-[700px] justify-center lg:justify-end lg:self-start lg:pt-1">
                <div className="w-full max-w-[620px]">
                  <ProductPreview />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="proof" className="container section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Preuves</p>
              <h2 className="section-heading mt-4 max-w-lg">
                Plus de bons prospects. Moins de temps perdu.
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
              <div className="grid items-stretch gap-4 sm:grid-cols-3">
                {proofStats.map((stat) => (
                  <Card key={stat.label} className="h-full border-slate-200/80 bg-white/95 hover:shadow-[0_22px_42px_rgba(15,23,42,0.08)]">
                    <CardContent className="p-6">
                      <p className="text-4xl font-semibold tracking-tight text-slate-950">{stat.value}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid items-stretch gap-4 md:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <Card key={testimonial.name} className="h-full border-slate-200/80 bg-white/95 hover:shadow-[0_22px_42px_rgba(15,23,42,0.08)]">
                    <CardContent className="flex h-full flex-col p-6">
                      <p className="text-sm leading-7 text-slate-700">“{testimonial.quote}”</p>
                      <div className="mt-auto pt-5">
                        <p className="font-semibold text-slate-950">{testimonial.name}</p>
                        <p className="text-xs uppercase tracking-[0.14em] text-slate-500">{testimonial.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="container section-shell">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Comment ça marche</p>
            <h2 className="section-heading mt-4">
              En 4 étapes, de la demande au client.
            </h2>
          </div>
          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Card key={step.title} className="h-full border-slate-200/80 bg-white/95 hover:shadow-[0_24px_44px_rgba(15,23,42,0.08)]">
                  <CardContent className="flex h-full flex-col p-7">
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
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Pourquoi c’est différent</p>
              <h2 className="section-heading mt-4 max-w-lg">
                Typeform collecte. FlowCapture convertit.
              </h2>
              <p className="section-copy mt-5 max-w-xl">
                Ici, le formulaire n’est qu’un début. Le vrai travail, c’est qualifier, orienter et faire avancer le prospect.
              </p>
            </div>
            <Card className="border-slate-200/80 bg-white/95">
              <CardContent className="p-7">
                <div className="grid gap-3 rounded-[20px] border border-slate-200 bg-slate-50 p-4">
                  {comparisonItems.map((item) => (
                    <div key={item.tool} className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3">
                      <p className="text-sm font-semibold text-slate-900">{item.tool}</p>
                      <p className="text-sm text-slate-600">{item.role}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-4">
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
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Aperçu produit</p>
            <h2 className="section-heading mt-4">
              Voyez exactement ce que vos prospects verront.
            </h2>
            <p className="section-copy mt-5">
              Formulaire, qualification, tableau de bord et paiement. Tout est visible en un coup d’œil.
            </p>
          </div>
          <div className="mt-12">
            <ProductPreview />
          </div>
          <div className="mt-9 flex justify-center">
            <Button asChild size="lg" className="min-w-[180px]">
              <Link href="/f/audit-growth-call">
                Voir une démo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <section id="pricing" className="container section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Tarifs</p>
            <h2 className="section-heading mt-4">
              Commencez gratuitement. Passez au payant quand ça convertit.
            </h2>
            <p className="section-copy mt-5">
              Testez sans risque, gardez ce qui rapporte, passez à l’offre supérieure quand vous avez plus de volume.
            </p>
          </div>
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
            <PricingCard
              name="Gratuit"
              price="0 EUR"
              decisionLabel="Pour tester votre premier tunnel"
              description="Pour tester votre premier tunnel de capture."
              microcopy="Idéal pour valider votre offre"
              features={["1 formulaire", "20 réponses / mois", "Marque FlowCapture visible", "Lien Calendly"]}
            />
            <PricingCard
              name="Pro"
              price="49 EUR"
              decisionLabel="Recommandé pour commencer à vendre"
              description="Pour freelances, consultants et indépendants qui veulent vendre plus vite."
              microcopy="Le meilleur ratio simplicité / revenu"
              features={[
                "10 formulaires",
                "500 réponses / mois",
                "Qualification et logique conditionnelle",
                "Export CSV",
                "Stripe intégré",
                "Suppression du branding",
              ]}
              highlighted
            />
            <PricingCard
              name="Équipe"
              price="149 EUR"
              decisionLabel="À choisir quand vous traitez du volume en équipe"
              description="Pour agences et équipes qui traitent plus de prospects et plus de volume."
              microcopy="Pour industrialiser votre acquisition"
              features={[
                "50 formulaires",
                "5000 réponses / mois",
                "Membres d’équipe",
                "Support prioritaire",
                "Analyses prêtes",
              ]}
            />
          </div>
        </section>

        <section id="final-cta" className="container section-shell pt-8">
          <Card className="overflow-hidden border-0 bg-primary text-white shadow-[0_30px_80px_rgba(13,76,136,0.25)]">
            <CardContent className="flex flex-col items-start justify-between gap-8 p-8 sm:p-10 md:flex-row md:items-center md:p-12">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.2em] text-white/70">Dernière étape</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Prêt à transformer vos prospects en clients ?</h2>
                <p className="mt-4 max-w-xl text-base leading-8 text-white/80">
                  Lancez votre tunnel aujourd’hui, testez gratuitement et remplacez enfin les formulaires qui ne vendent pas.
                </p>
              </div>
              <Button className="min-w-[250px] bg-white text-primary shadow-[0_18px_38px_rgba(255,255,255,0.18)] hover:bg-white/92" size="lg" asChild>
                <Link href="/sign-up">Créer mon compte gratuitement</Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
