import { AutomationRule, Form, FormField } from "@prisma/client";

type AnswerMap = Record<string, string | string[] | number | boolean | null>;

function normalizeValue(value: unknown) {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value;
  if (typeof value === "string") return value;
  return null;
}

export function calculateScore(fields: FormField[], answers: AnswerMap) {
  return fields.reduce((total, field) => {
    const answer = answers[field.key];
    if (!answer) return total;

    if (field.type === "SELECT" || field.type === "RADIO") {
      return total + field.scoringWeight;
    }

    if (field.type === "CHECKBOX" && Array.isArray(answer)) {
      return total + field.scoringWeight * answer.length;
    }

    return total + (field.scoringWeight > 0 ? field.scoringWeight : 0);
  }, 0);
}

export function evaluateRules(
  form: Form & { rules: AutomationRule[] },
  answers: AnswerMap,
  baseScore: number,
) {
  let score = baseScore;
  const tags = new Set<string>();
  let redirectTarget = form.successRedirectUrl ?? null;

  for (const rule of form.rules) {
    const answer = rule.fieldKey ? normalizeValue(answers[rule.fieldKey]) : null;

    const matches =
      rule.operator === "equals"
        ? answer === rule.value
        : rule.operator === "contains" && typeof answer === "string" && Boolean(rule.value)
          ? answer.toLowerCase().includes(rule.value!.toLowerCase())
          : rule.operator === "score_gt"
            ? baseScore > (rule.scoreGt ?? 0)
            : false;

    if (!matches) {
      continue;
    }

    score += rule.scoreDelta;

    if (rule.tag) {
      tags.add(rule.tag);
    }

    if (rule.redirectUrl) {
      redirectTarget = rule.redirectUrl;
    }
  }

  const isQualified = score >= 7;

  if (isQualified && form.qualifiedRedirectUrl) {
    redirectTarget = form.qualifiedRedirectUrl;
  }

  if (!isQualified && form.disqualifiedRedirectUrl) {
    redirectTarget = form.disqualifiedRedirectUrl;
  }

  return {
    score,
    isQualified,
    tags: Array.from(tags),
    redirectTarget,
  };
}
