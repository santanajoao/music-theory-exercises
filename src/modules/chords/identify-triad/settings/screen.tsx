"use client";

import { ArrowLeft, Play } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/modules/shadcn/ui/button";
import { Checkbox } from "@/modules/shadcn/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/modules/shadcn/ui/field";
import { ROUTES } from "@/modules/shared/constants/routes";
import { useIdentifyTriadSettings } from "./use-identify-triad-settings";

const CHORD_OPTIONS = [
  {
    id: "includeAccidentals",
    label: "Incluir acidentes",
    description: "Adiciona fundamentais com sustenidos e bemóis, como C#, Db e F#m.",
  },
  {
    id: "includeDiminishedAndAugmented",
    label: "Incluir diminutos e aumentados",
    description: "Ativa os dois tipos juntos, como C° e C+.",
  },
  {
    id: "includeSuspended",
    label: "Incluir acordes suspensos",
    description: "Ativa sus2 e sus4, como Csus2 e Csus4.",
  },
] as const;

export function IdentifyTriadSettingsScreen() {
  const { settings, setTriadOption } = useIdentifyTriadSettings();

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-6 px-4 pt-8 pb-6">
      <header className="flex items-center gap-4">
        <Link
          href={ROUTES.CHORDS}
          aria-label="Voltar para os exercícios de acordes"
          className={buttonVariants({ variant: "outline", size: "icon-lg" })}
        >
          <ArrowLeft aria-hidden="true" />
        </Link>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Configurar exercício</h1>
          <p className="text-sm text-muted-foreground">Qual é a tríade?</p>
        </div>
      </header>

      <FieldGroup className="gap-6">
        <FieldSet className="gap-2">
          <FieldLegend className="mb-2">Acordes incluídos</FieldLegend>
          <div className="divide-y divide-border rounded-xl border border-border bg-card">
            {CHORD_OPTIONS.map(({ id, label, description }) => (
              <Field
                key={id}
                orientation="horizontal"
                className="justify-between p-4"
              >
                <FieldContent className="gap-1">
                  <FieldLabel htmlFor={id} className="text-base font-semibold">
                    {label}
                  </FieldLabel>
                  <FieldDescription id={`${id}-description`}>
                    {description}
                  </FieldDescription>
                </FieldContent>
                <Checkbox
                  id={id}
                  aria-describedby={`${id}-description`}
                  checked={settings[id]}
                  onCheckedChange={(checked) => setTriadOption(id, checked === true)}
                />
              </Field>
            ))}
          </div>
        </FieldSet>
      </FieldGroup>

      <Link
        href={ROUTES.IDENTIFY_TRIAD}
        className={buttonVariants({ size: "lg", className: "mt-auto w-full" })}
      >
        <Play aria-hidden="true" data-icon="inline-start" />
        Começar prática
      </Link>
    </main>
  );
}
