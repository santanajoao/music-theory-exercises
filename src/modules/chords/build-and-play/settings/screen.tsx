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
import { RadioGroup, RadioGroupItem } from "@/modules/shadcn/ui/radio-group";
import { ROUTES } from "@/modules/shared/constants/routes";
import { SWITCH_MODE } from "../constants/practice-settings";
import { TempoField } from "./components/tempo-field/tempo-field";
import { usePracticeSettings } from "./use-practice-settings";

const SWITCH_OPTIONS = [
  {
    value: SWITCH_MODE.AUTOMATIC,
    label: "Automática",
    description: "O app troca de acorde após um intervalo.",
  },
  {
    value: SWITCH_MODE.MANUAL,
    label: "Manual",
    description: "Você avança ao tocar em Próximo acorde.",
  },
];

const CHORD_OPTIONS = [
  {
    id: "includeAccidentals",
    label: "Incluir acidentes",
    description: "Adiciona sustenidos e bemóis, como C#, C#m e Bb.",
  },
  {
    id: "includeDiminishedAndAugmented",
    label: "Incluir diminutos e aumentados",
    description: "Ativa os dois tipos juntos, como C° e C+.",
  },
] as const;

export function ChordPracticeSettingsScreen() {
  const {
    settings,
    setSwitchMode,
    setTempo,
    setChordOption,
    isAutomatic,
    setCustomSeconds,
  } = usePracticeSettings();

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
          <p className="text-sm text-muted-foreground">Montar e tocar acordes</p>
        </div>
      </header>

      <FieldGroup className="gap-6">
        <FieldSet className="gap-2">
          <FieldLegend className="mb-2">Modo de troca</FieldLegend>
          <RadioGroup
            aria-label="Modo de troca"
            value={settings.switchMode}
            onValueChange={setSwitchMode}
            className="gap-2"
          >
            {SWITCH_OPTIONS.map(({ value, label, description }) => (
              <FieldLabel
                key={value}
                htmlFor={value}
                className="w-full items-center gap-3 rounded-xl border border-border bg-card p-4 has-data-checked:border-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
              >
                <RadioGroupItem id={value} value={value} />
                <span className="flex flex-col gap-1">
                  <span className="text-base font-semibold">{label}</span>
                  <span className="text-sm font-normal text-muted-foreground">
                    {description}
                  </span>
                </span>
              </FieldLabel>
            ))}
          </RadioGroup>
        </FieldSet>

        {isAutomatic && (
          <TempoField
            tempo={settings.tempo}
            onTempoChange={setTempo}
            customSeconds={settings.customSeconds}
            onCustomSecondsChange={setCustomSeconds}
          />
        )}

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
                  onCheckedChange={(checked) => setChordOption(id, checked)}
                />
              </Field>
            ))}
          </div>
        </FieldSet>
      </FieldGroup>

      <Link
        href={ROUTES.BUILD_AND_SWITCH_CHORDS}
        className={buttonVariants({ size: "lg", className: "mt-auto w-full" })}
      >
        <Play aria-hidden="true" data-icon="inline-start" />
        Começar prática
      </Link>
    </main>
  );
}
