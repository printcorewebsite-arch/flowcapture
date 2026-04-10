"use client";

import { useMemo, useState, useTransition } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Form, FormField } from "@prisma/client";
import { parseJsonArray } from "@/lib/utils";

type FormWithFields = Form & {
  fields: FormField[];
};

function fieldInput(field: FormField, value: string | string[] | undefined, setValue: (value: string | string[]) => void) {
  switch (field.type) {
    case "TEXTAREA":
      return (
        <Textarea
          value={typeof value === "string" ? value : ""}
          onChange={(event) => setValue(event.target.value)}
          placeholder={field.placeholder ?? ""}
        />
      );
    case "SELECT":
      return (
        <select
          className="flex h-11 w-full rounded-2xl border bg-white px-4 py-2 text-sm shadow-sm outline-none"
          value={typeof value === "string" ? value : ""}
          onChange={(event) => setValue(event.target.value)}
        >
          <option value="">Selectionnez</option>
          {parseJsonArray(field.options).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    case "RADIO":
      return (
        <div className="grid gap-3">
          {parseJsonArray(field.options).map((option) => (
            <label key={option} className="flex cursor-pointer items-center gap-3 rounded-2xl border bg-white p-4 text-sm">
              <input
                type="radio"
                name={field.key}
                checked={value === option}
                onChange={() => setValue(option)}
              />
              {option}
            </label>
          ))}
        </div>
      );
    case "CHECKBOX":
      return (
        <div className="grid gap-3">
          {parseJsonArray(field.options).map((option) => {
            const current = Array.isArray(value) ? value : [];

            return (
              <label key={option} className="flex cursor-pointer items-center gap-3 rounded-2xl border bg-white p-4 text-sm">
                <input
                  type="checkbox"
                  checked={current.includes(option)}
                  onChange={(event) =>
                    setValue(
                      event.target.checked ? [...current, option] : current.filter((item) => item !== option),
                    )
                  }
                />
                {option}
              </label>
            );
          })}
        </div>
      );
    default:
      return (
        <Input
          type={field.type === "EMAIL" ? "email" : field.type === "PHONE" ? "tel" : field.type === "NUMBER" ? "number" : field.type === "DATE" ? "date" : "text"}
          value={typeof value === "string" ? value : ""}
          onChange={(event) => setValue(event.target.value)}
          placeholder={field.placeholder ?? ""}
        />
      );
  }
}

export function PublicForm({ form }: { form: FormWithFields }) {
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState<{
    success: boolean;
    message: string;
    redirectUrl?: string | null;
    paymentUrl?: string | null;
  } | null>(null);

  const steps = useMemo(() => {
    const map = new Map<number, FormField[]>();

    for (const field of [...form.fields].sort((a, b) => a.step - b.step || a.position - b.position)) {
      const current = map.get(field.step) ?? [];
      current.push(field);
      map.set(field.step, current);
    }

    return Array.from(map.entries()).sort(([a], [b]) => a - b);
  }, [form.fields]);

  const [currentStep, setCurrentStep] = useState(0);

  const fields = steps[currentStep]?.[1] ?? [];
  const isLastStep = currentStep === steps.length - 1;

  function validateStep(stepFields: FormField[]) {
    const nextErrors: Record<string, string> = {};

    for (const field of stepFields) {
      if (!field.required) continue;

      const value = answers[field.key];
      const isEmpty =
        value === undefined ||
        value === null ||
        value === "" ||
        (Array.isArray(value) && value.length === 0);

      if (isEmpty) {
        nextErrors[field.key] = "Ce champ est requis.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    if (!validateStep(fields)) {
      return;
    }

    startTransition(async () => {
      const response = await fetch(`/api/public-forms/${form.slug}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ answers }),
      });

      const data = await response.json();
      if (!response.ok) {
        setSubmitted({
          success: false,
          message: data.message ?? "Une erreur est survenue.",
        });
        return;
      }

      setSubmitted(data);

      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
        return;
      }

      if (data.redirectUrl) {
        setTimeout(() => {
          window.location.href = data.redirectUrl;
        }, 1200);
      }
    });
  }

  if (submitted?.success) {
    return (
      <div className="rounded-[32px] border bg-white p-8 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Envoye</p>
        <h2 className="mt-4 text-3xl font-semibold">{submitted.message}</h2>
        <p className="mt-3 text-muted-foreground">
          {submitted.redirectUrl
            ? "Vous allez etre redirige dans quelques secondes."
            : "Votre demande a bien ete prise en compte."}
        </p>
      </div>
    );
  }

  if (submitted && !submitted.success) {
    return (
      <div className="rounded-[32px] border bg-white p-8 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Action requise</p>
        <h2 className="mt-4 text-2xl font-semibold">{submitted.message}</h2>
        <p className="mt-3 text-muted-foreground">Corrigez les informations ou reessayez dans quelques instants.</p>
        <Button className="mt-6" variant="outline" onClick={() => setSubmitted(null)}>
          Revenir au formulaire
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-[32px] border bg-white p-6 shadow-soft sm:p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Formulaire multi-etapes</p>
          <p className="text-sm text-muted-foreground">
            Etape {currentStep + 1} / {steps.length}
          </p>
          <div className="mt-2 flex gap-2">
            {steps.map(([step]) => (
              <div
                key={step}
                className={`h-2 w-12 rounded-full ${step <= currentStep + 1 ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </div>
        </div>
        <div className="hidden rounded-2xl bg-muted px-4 py-2 text-xs font-medium text-muted-foreground sm:block">
          Reponse en moins de 2 min
        </div>
      </div>

      <div className="space-y-6">
        {fields.map((field) => (
          <div key={field.id} className="space-y-2">
            <label className="text-sm font-medium">
              {field.label}
              {field.required ? " *" : ""}
            </label>
            {field.helpText ? <p className="text-sm text-muted-foreground">{field.helpText}</p> : null}
            {fieldInput(field, answers[field.key], (value) =>
              setAnswers((current) => ({
                ...current,
                [field.key]: value,
              })),
            )}
            {errors[field.key] ? <p className="text-sm text-red-600">{errors[field.key]}</p> : null}
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button variant="outline" onClick={() => setCurrentStep((step) => Math.max(step - 1, 0))} disabled={currentStep === 0 || isPending}>
          Retour
        </Button>
        {isLastStep ? (
          <Button onClick={handleSubmit} disabled={isPending}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Envoyer la demande
          </Button>
        ) : (
          <Button
            onClick={() => {
              if (!validateStep(fields)) {
                return;
              }

              setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
            }}
          >
            Continuer
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
