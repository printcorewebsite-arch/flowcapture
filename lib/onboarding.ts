type TemplateDefinition = {
  id: string;
  objective: "leads" | "sales" | "qualification";
  title: string;
  description: string;
  successMessage: string;
  fields: Array<{
    key: string;
    label: string;
    type: "TEXT" | "EMAIL" | "PHONE" | "NUMBER" | "DATE" | "SELECT" | "RADIO" | "CHECKBOX" | "TEXTAREA";
    required: boolean;
    step: number;
    position: number;
    options?: string[];
    scoringWeight?: number;
  }>;
};

export const onboardingObjectives = [
  { id: "leads", label: "Obtenir des leads", description: "Capturez plus de demandes et triez vite les bons profils." },
  { id: "sales", label: "Vendre un service", description: "Ajoutez une sortie paiement ou call a la fin du tunnel." },
  { id: "qualification", label: "Qualifier des prospects", description: "Scorez les reponses et priorisez ce qui vaut votre temps." },
] as const;

export const onboardingTemplates: TemplateDefinition[] = [
  {
    id: "lead-audit",
    objective: "leads",
    title: "Demande de diagnostic",
    description: "Recuperez des leads qualifies pour vos offres de service.",
    successMessage: "Merci. Nous revenons vers vous rapidement avec la suite.",
    fields: [
      { key: "full_name", label: "Votre nom", type: "TEXT", required: true, step: 1, position: 1 },
      { key: "email", label: "Email pro", type: "EMAIL", required: true, step: 1, position: 2 },
      { key: "company", label: "Entreprise", type: "TEXT", required: false, step: 2, position: 1 },
      { key: "need", label: "Votre besoin", type: "TEXTAREA", required: true, step: 2, position: 2 },
    ],
  },
  {
    id: "service-sale",
    objective: "sales",
    title: "Vendre un audit ou une prestation",
    description: "Filtrez les demandes puis proposez un appel ou un paiement.",
    successMessage: "Merci. Si votre profil correspond, vous pouvez passer a l etape suivante.",
    fields: [
      { key: "full_name", label: "Votre nom", type: "TEXT", required: true, step: 1, position: 1 },
      { key: "email", label: "Email", type: "EMAIL", required: true, step: 1, position: 2 },
      {
        key: "budget",
        label: "Budget disponible",
        type: "SELECT",
        required: true,
        step: 2,
        position: 1,
        options: ["Moins de 1000 EUR", "1000 - 3000 EUR", "3000 EUR et plus"],
        scoringWeight: 3,
      },
      { key: "need", label: "Ce que vous voulez acheter", type: "TEXTAREA", required: true, step: 2, position: 2 },
    ],
  },
  {
    id: "qualification-call",
    objective: "qualification",
    title: "Qualification avant appel",
    description: "Priorisez les bons prospects avant de bloquer du temps dans votre agenda.",
    successMessage: "Merci. Les profils prioritaires sont invites a reserver un appel.",
    fields: [
      { key: "full_name", label: "Votre nom", type: "TEXT", required: true, step: 1, position: 1 },
      { key: "email", label: "Email pro", type: "EMAIL", required: true, step: 1, position: 2 },
      {
        key: "urgency",
        label: "Quand voulez-vous avancer ?",
        type: "RADIO",
        required: true,
        step: 2,
        position: 1,
        options: ["Cette semaine", "Ce mois-ci", "Plus tard"],
        scoringWeight: 2,
      },
      { key: "need", label: "Contexte de la demande", type: "TEXTAREA", required: true, step: 2, position: 2 },
    ],
  },
];

export function getTemplatesForObjective(objective: string) {
  return onboardingTemplates.filter((template) => template.objective === objective);
}

export function getTemplateById(templateId: string) {
  return onboardingTemplates.find((template) => template.id === templateId) ?? null;
}
