# FlowCapture

FlowCapture est un SaaS B2B focalise sur un angle simple a vendre: `le formulaire qui transforme un visiteur en lead qualifie, appel reserve ou client payant`.

Le produit s inspire de Typeform, Tally, Calendly et Stripe, mais avec un positionnement plus business:

- creation de formulaires multi-etapes premium
- qualification par score et regles simples
- redirections intelligentes
- lien Calendly
- paiement Stripe Checkout
- dashboard de suivi des leads

## 1. Vision produit

### Resume business

- Le probleme est clair et douloureux: trop de leads non qualifies, trop d aller-retours manuels, et trop peu de conversion entre contact et revenu.
- Les clients paient parce que le produit agit directement sur le pipe commercial: gain de temps, meilleurs leads, plus de calls reserves et plus de paiements.
- Le SaaS est scalable car la logique est self-serve, basee sur templates, formulaires, metadonnees et automatisations simples.
- C est plus malin qu un outil trop complexe car le MVP se vend sur un ROI immediat plutot que sur une promesse abstraite.
- Les premiers clients a viser sont les consultants premium, agences de services et cabinets B2B.

### ICP prioritaire

1. Consultants et freelances premium
Probleme principal: leads peu qualifies et temps perdu avant l appel.
Promesse: filtrer et router automatiquement les bons prospects.
Pricing envisageable: `49 EUR / mois`.
Canal acquisition: LinkedIn, contenu expert, outbound cible.

2. Agences de services
Probleme principal: demandes heterogenes et avant-vente chronophage.
Promesse: standardiser la qualification, pousser les meilleurs leads vers l appel ou le paiement.
Pricing envisageable: `149 EUR / mois`.
Canal acquisition: outbound email, partenariats no-code, communautes d agences.

3. Cabinets et services B2B
Probleme principal: prise de contact peu structuree et onboarding manuel.
Promesse: transformer la page contact en tunnel commercial.
Pricing envisageable: `149-299 EUR / mois`.
Canal acquisition: SEO a forte intention, prospection sectorielle, revendeurs.

### Proposition de valeur

- Headline: `Transformez vos visiteurs en leads qualifies, appels reserves et clients payants.`
- Subheadline: `FlowCapture remplace vos formulaires generiques par un tunnel de conversion premium avec qualification, redirections intelligentes, Calendly et Stripe.`
- 3 benefices:
  - Capturez plus de leads avec des formulaires multi-etapes concus pour convertir.
  - Eliminez les prospects hors cible grace au scoring et aux routes conditionnelles.
  - Accedez plus vite au revenu avec rendez-vous et paiement integres au bon moment.
- Offre:
  - `Lancez un tunnel de capture vendable en moins d une heure, sans equipe produit.`

### Pricing recommande

- Free: `1 formulaire`, `20 reponses/mois`, branding visible
- Pro: `49 EUR/mois`, `10 formulaires`, `500 reponses/mois`, logique conditionnelle, CSV, Stripe, suppression branding
- Business: `149 EUR/mois`, `50 formulaires`, `5000 reponses/mois`, equipe, support prioritaire, analytics prets

### Differenciation choisie

Angle retenu: `focus conversion lead-to-call-or-payment`.

Pourquoi cet angle:

- plus simple a comprendre qu un form builder generique
- relie directement le produit au chiffre d affaires
- facilite les demos, le copywriting et l acquisition
- permet de vendre le MVP sans attendre des fonctions complexes type automation enterprise

## 2. Stack et architecture

### Stack

- Next.js App Router
- TypeScript
- SQLite local pour le dev rapide
- PostgreSQL pret pour la production via `prisma/schema.postgres.prisma`
- Prisma
- Tailwind CSS
- composants UI inspirés shadcn
- auth credentials maison avec cookie signe pour un MVP autonome et simple a deployer
- Stripe Checkout
- Resend pour les emails
- Vercel pour le deploiement

Le choix d une auth credentials maison garde un codebase autonome, simple a auditer et facile a migrer vers un provider externe plus tard si besoin.

### Schema BDD

Modeles principaux:

- `User`
- `Workspace`
- `Membership`
- `Form`
- `FormField`
- `AutomationRule`
- `Submission`

Logique:

- un utilisateur appartient a un workspace via `Membership`
- un workspace possede plusieurs formulaires
- un formulaire contient des champs et des regles d automation
- une submission stocke les reponses, le score, le statut, les tags et le paiement

### Routes principales

- `/` landing page
- `/sign-in`
- `/sign-up`
- `/dashboard`
- `/dashboard/forms/new`
- `/dashboard/forms/[formId]/edit`
- `/dashboard/forms/[formId]/submissions`
- `/dashboard/submissions`
- `/dashboard/submissions/[submissionId]`
- `/dashboard/billing`
- `/dashboard/settings`
- `/f/[slug]` page publique du formulaire
- `/api/public-forms/[slug]/submit`
- `/api/embed/[slug]`
- `/api/stripe/checkout`
- `/api/stripe/portal`
- `/api/webhooks/stripe`

### Permissions

- `OWNER`: acces total, billing inclus
- `ADMIN`: gestion operationnelle du workspace
- `MEMBER`: consultation et traitement des leads

Le code prepare ce modele, meme si le MVP n expose pas encore toutes les interfaces de gestion fine des roles.

### Structure dossiers

```txt
app/
  (marketing)/
  (auth)/
  dashboard/
  f/
  api/
components/
  forms/
  layout/
  marketing/
  ui/
emails/
lib/
prisma/
```

## 3. Fonctionnalites MVP couvertes

- Auth email / mot de passe
- Workspace simple
- Onboarding par creation de compte + workspace
- Creation de formulaire
- Edition de champs, etapes, score et regles
- Publication via slug
- Page publique responsive
- Script embed via iframe
- Capture des submissions
- Qualification par score et tags
- Redirection intelligente
- Calendly via lien
- Stripe Checkout pour abonnement et paiement post-submission
- Emails de notification et confirmation
- Dashboard submissions
- Recherche / filtre
- Detail d une submission

## 4. Setup local

### Prerequis

- Node.js 20+
- npm ou pnpm

### Installation

```bash
npm install
cp .env.example .env
```

Renseignez ensuite les variables d environnement.

### Variables d environnement

```env
APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/flowcapture?schema=public"
AUTH_SECRET="replace-with-a-long-random-secret"
NEXTAUTH_SECRET="replace-with-a-long-random-secret"
NEXTAUTH_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_xxx"
STRIPE_WEBHOOK_SECRET="whsec_xxx"
STRIPE_PRO_PRICE_ID="price_xxx"
STRIPE_BUSINESS_PRICE_ID="price_xxx"
RESEND_API_KEY="re_xxx"
EMAIL_FROM="FlowCapture <onboarding@resend.dev>"
```

### Base de donnees

Dev rapide local:

```bash
npm run prisma:generate
npx prisma db push --accept-data-loss
npm run prisma:seed
```

Stack PostgreSQL:

```bash
npm run prisma:generate:postgres
npm run prisma:migrate:postgres -- --name init
npm run prisma:seed
```

### Lancement

```bash
npm run dev
```

Compte demo seed:

- email: `founder@flowcapture.app`
- password: `password123`

### Deploiement

- deploy sur Vercel
- base PostgreSQL managée
- configurer les secrets Vercel
- renseigner les webhooks Stripe vers `/api/webhooks/stripe`
- configurer le domaine app et les price IDs Stripe

## 5. Production checklist

### Variables Vercel

Renseignez en `Production` dans Vercel:

```env
APP_URL="https://app.votre-domaine.com"
NEXT_PUBLIC_APP_URL="https://app.votre-domaine.com"
DATABASE_URL="postgresql://..."
AUTH_SECRET="long-random-secret"
NEXTAUTH_SECRET="long-random-secret"
NEXTAUTH_URL="https://app.votre-domaine.com"
STRIPE_SECRET_KEY="sk_live_or_sk_test"
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRO_PRICE_ID="price_..."
STRIPE_BUSINESS_PRICE_ID="price_..."
RESEND_API_KEY="re_..."
EMAIL_FROM="FlowCapture <hello@app.votre-domaine.com>"
```

Le code accepte aussi automatiquement `VERCEL_PROJECT_PRODUCTION_URL` et `VERCEL_URL` en fallback si `APP_URL` n est pas encore defini.

### Resend

1. Ajoutez votre domaine dans Resend.
2. Creez les enregistrements DNS demandes par Resend.
3. Attendez le statut `Verified`.
4. Remplacez `EMAIL_FROM` par une adresse de ce domaine.
5. Refaites une soumission de formulaire pour verifier:
   - email prospect
   - email proprietaire

### Stripe

1. Gardez des produits/prix `Pro` et `Business`.
2. Configurez le webhook vers:
   - `https://app.votre-domaine.com/api/webhooks/stripe`
3. Activez au minimum les evenements:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Verifiez:
   - upgrade plan depuis `/dashboard/billing`
   - paiement apres soumission
   - portail Stripe via `/api/stripe/portal`

### Go-live

1. Pointez votre domaine sur Vercel.
2. Renseignez toutes les variables `Production`.
3. Redeployez.
4. Configurez le webhook Stripe sur l URL publique.
5. Verifiez le domaine Resend.
6. Testez:
   - inscription
   - connexion
   - creation et publication d un formulaire
   - soumission
   - checkout Stripe
   - email prospect
   - email proprietaire
   - export CSV
   - portail Stripe

## 6. Notes produit

- Le drag and drop n est pas implemente dans ce MVP: l ordre reste editable proprement par `step` et `position`, ce qui est plus rapide a shipper.
- L integration calendrier native n est pas encore presente: le produit est pret pour une V2 avec sync agenda.
- Le moteur de logique conditionnelle est volontairement simple pour accelerer le time-to-market.

## 7. Roadmap V2 la plus rentable

1. Analytics avances
2. Templates de formulaires par vertical
3. Webhooks et integrations CRM
4. Domaine custom
5. White-label / suppression branding plus poussee
6. A/B testing des etapes
7. IA pour optimiser questions et score
8. Prise de rendez-vous native

## 8. Fichiers importants

- [Schema Prisma](/Users/amar/Documents/New%20project/prisma/schema.prisma)
- [Landing page](/Users/amar/Documents/New project/components/marketing/landing-page.tsx)
- [Dashboard principal](/Users/amar/Documents/New%20project/app/dashboard/page.tsx)
- [Builder de formulaire](/Users/amar/Documents/New%20project/components/forms/form-builder.tsx)
- [Soumission publique](/Users/amar/Documents/New project/app/api/public-forms/[slug]/submit/route.ts)
