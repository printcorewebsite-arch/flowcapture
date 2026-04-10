"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { parseJsonArray } from "@/lib/utils";
import type { AutomationRule, Form, FormField } from "@prisma/client";

type BuilderProps = {
  form: Form & { fields: FormField[]; rules: AutomationRule[] };
};

const fieldTypeOptions = ["TEXT", "EMAIL", "PHONE", "NUMBER", "DATE", "SELECT", "RADIO", "CHECKBOX", "TEXTAREA"];

export function FormBuilder({ form }: BuilderProps) {
  const [fieldCount, setFieldCount] = useState(form.fields.length);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6 rounded-[32px] border bg-white p-6 shadow-soft">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Titre</label>
            <Input name="title" defaultValue={form.title} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Slug</label>
            <Input name="slug" defaultValue={form.slug} />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Description</label>
          <Textarea name="description" defaultValue={form.description ?? ""} className="min-h-[96px]" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Message final</label>
            <Input name="successMessage" defaultValue={form.successMessage ?? ""} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Lien Calendly</label>
            <Input name="calendlyUrl" defaultValue={form.calendlyUrl ?? ""} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium">Redirection par defaut</label>
            <Input name="successRedirectUrl" defaultValue={form.successRedirectUrl ?? ""} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Redirection qualifie</label>
            <Input name="qualifiedRedirectUrl" defaultValue={form.qualifiedRedirectUrl ?? ""} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Redirection non qualifie</label>
            <Input name="disqualifiedRedirectUrl" defaultValue={form.disqualifiedRedirectUrl ?? ""} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium">Paiement requis</label>
            <select name="requirePayment" defaultValue={form.requirePayment ? "true" : "false"} className="h-11 w-full rounded-2xl border bg-white px-4 text-sm">
              <option value="false">Non</option>
              <option value="true">Oui</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Montant (cents)</label>
            <Input name="paymentAmountCents" type="number" defaultValue={form.paymentAmountCents ?? 0} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Label paiement</label>
            <Input name="paymentLabel" defaultValue={form.paymentLabel ?? ""} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Statut</label>
            <select name="status" defaultValue={form.status} className="h-11 w-full rounded-2xl border bg-white px-4 text-sm">
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Script embed</label>
            <Textarea
              readOnly
              className="min-h-[88px] bg-muted/40 text-xs"
              value={`<script async src="${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/api/embed/${form.slug}"></script>`}
            />
          </div>
        </div>

        <div className="space-y-4 rounded-[28px] bg-muted/70 p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Champs du formulaire</h3>
              <p className="text-sm text-muted-foreground">Edition simple pour aller vite en MVP.</p>
            </div>
            <Button type="button" variant="outline" onClick={() => setFieldCount((count) => count + 1)}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un champ
            </Button>
          </div>

          <div className="space-y-4">
            {Array.from({ length: fieldCount }).map((_, index) => {
              const field = form.fields[index];

              return (
                <div key={field?.id ?? `new-${index}`} className="rounded-[24px] border bg-white p-4">
                  <input type="hidden" name={`fields.${index}.id`} defaultValue={field?.id ?? ""} />
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium">Key</label>
                      <Input name={`fields.${index}.key`} defaultValue={field?.key ?? `field_${index + 1}`} />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium">Label</label>
                      <Input name={`fields.${index}.label`} defaultValue={field?.label ?? ""} />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium">Type</label>
                      <select
                        name={`fields.${index}.type`}
                        defaultValue={field?.type ?? "TEXT"}
                        className="h-11 w-full rounded-2xl border bg-white px-4 text-sm"
                      >
                        {fieldTypeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium">Etape</label>
                      <Input name={`fields.${index}.step`} type="number" defaultValue={field?.step ?? 1} />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium">Position</label>
                      <Input name={`fields.${index}.position`} type="number" defaultValue={field?.position ?? index + 1} />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium">Score</label>
                      <Input name={`fields.${index}.scoringWeight`} type="number" defaultValue={field?.scoringWeight ?? 0} />
                    </div>
                    <div className="md:col-span-2">
                      <label className="mb-2 block text-sm font-medium">Options (separees par une virgule)</label>
                      <Input
                        name={`fields.${index}.options`}
                        defaultValue={field?.options ? parseJsonArray(field.options).join(", ") : ""}
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" name={`fields.${index}.required`} defaultChecked={field?.required ?? false} />
                      Champ requis
                    </label>
                    {!field ? (
                      <Button type="button" variant="ghost" size="sm" onClick={() => setFieldCount((count) => Math.max(count - 1, 0))}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 rounded-[28px] bg-muted/70 p-5">
          <h3 className="font-semibold">Automations simples</h3>
          <p className="text-sm text-muted-foreground">Regles MVP: tag, score et redirection.</p>

          {Array.from({ length: Math.max(form.rules.length, 2) }).map((_, index) => {
            const rule = form.rules[index];

            return (
              <div key={rule?.id ?? index} className="grid gap-4 rounded-[24px] border bg-white p-4 md:grid-cols-2">
                <input type="hidden" name={`rules.${index}.id`} defaultValue={rule?.id ?? ""} />
                <div>
                  <label className="mb-2 block text-sm font-medium">Nom</label>
                  <Input name={`rules.${index}.name`} defaultValue={rule?.name ?? ""} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Champ cible</label>
                  <Input name={`rules.${index}.fieldKey`} defaultValue={rule?.fieldKey ?? ""} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Operateur</label>
                  <select name={`rules.${index}.operator`} defaultValue={rule?.operator ?? "equals"} className="h-11 w-full rounded-2xl border bg-white px-4 text-sm">
                    <option value="equals">equals</option>
                    <option value="contains">contains</option>
                    <option value="score_gt">score_gt</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Valeur / score cible</label>
                  <Input name={`rules.${index}.value`} defaultValue={rule?.value ?? ""} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Tag</label>
                  <Input name={`rules.${index}.tag`} defaultValue={rule?.tag ?? ""} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Bonus score</label>
                  <Input name={`rules.${index}.scoreDelta`} type="number" defaultValue={rule?.scoreDelta ?? 0} />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium">Redirection</label>
                  <Input name={`rules.${index}.redirectUrl`} defaultValue={rule?.redirectUrl ?? ""} />
                </div>
              </div>
            );
          })}
        </div>

        <Button type="submit">Enregistrer le formulaire</Button>
      </div>

      <div className="rounded-[32px] border bg-white p-6 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Preview</p>
        <h3 className="mt-3 text-2xl font-semibold">{form.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{form.description}</p>
        <div className="mt-6 space-y-4">
          {form.fields.slice(0, 4).map((field) => (
            <div key={field.id} className="rounded-[24px] border bg-muted/40 p-4">
              <p className="text-sm font-medium">{field.label}</p>
              <div className="mt-3 h-11 rounded-2xl border bg-white" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
