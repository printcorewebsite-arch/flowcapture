export type WorkspacePlan = "FREE" | "PRO" | "BUSINESS";

export const plans: Record<
  WorkspacePlan,
  {
    name: string;
    monthlyPrice: number;
    formLimit: number;
    submissionLimit: number;
    teamSeats: number;
    features: string[];
  }
> = {
  FREE: {
    name: "Free",
    monthlyPrice: 0,
    formLimit: 1,
    submissionLimit: 20,
    teamSeats: 1,
    features: ["1 formulaire publie", "20 reponses / mois", "Branding FlowCapture"],
  },
  PRO: {
    name: "Pro",
    monthlyPrice: 49,
    formLimit: 10,
    submissionLimit: 500,
    teamSeats: 3,
    features: [
      "Jusqu'a 10 formulaires",
      "500 reponses / mois",
      "Logique conditionnelle",
      "Export CSV",
      "Stripe Checkout",
      "Suppression du branding",
    ],
  },
  BUSINESS: {
    name: "Business",
    monthlyPrice: 149,
    formLimit: 50,
    submissionLimit: 5000,
    teamSeats: 10,
    features: [
      "50 formulaires",
      "5000 reponses / mois",
      "Equipe et roles",
      "Priorite support",
      "Analytics avances prets",
      "Workflows volumes plus eleves",
    ],
  },
};

export function getPlanConfig(plan: WorkspacePlan) {
  return plans[plan];
}
