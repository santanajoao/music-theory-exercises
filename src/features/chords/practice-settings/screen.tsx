"use client";

import { ArrowLeft, Minus, Play, Plus } from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ROUTES } from "@/lib/routes";
import {
  MAX_SECONDS,
  MIN_SECONDS,
  SWITCH_MODE,
  TEMPO,
  TEMPO_SECONDS,
} from "../practice-settings";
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

const TEMPO_OPTIONS = [
  { value: TEMPO.SLOW, label: "Lento", seconds: TEMPO_SECONDS[TEMPO.SLOW] },
  { value: TEMPO.MEDIUM, label: "Médio", seconds: TEMPO_SECONDS[TEMPO.MEDIUM] },
  { value: TEMPO.FAST, label: "Rápido", seconds: TEMPO_SECONDS[TEMPO.FAST] },
  { value: TEMPO.CUSTOM, label: "Personalizado" },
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
    isCustom,
    customSecondsInput,
    canDecrease,
    canIncrease,
    handleCustomSecondsChange,
    handleCustomSecondsBlur,
    decreaseSeconds,
    increaseSeconds,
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
          <FieldSet className="gap-2">
            <FieldLegend className="mb-2">Tempo por acorde</FieldLegend>
            <RadioGroup
              aria-label="Tempo por acorde"
              value={settings.tempo}
              onValueChange={setTempo}
              className="grid-cols-2 gap-2"
            >
              {TEMPO_OPTIONS.map(({ value, label, seconds }) => (
                <FieldLabel
                  key={value}
                  htmlFor={value}
                  className="min-h-10 w-full items-center justify-between rounded-xl border border-border bg-card px-3 py-2 has-data-checked:border-primary has-data-checked:text-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
                >
                  <RadioGroupItem id={value} value={value} className="sr-only" />
                  <span>{label}</span>
                  {seconds !== undefined && (
                    <span className="whitespace-nowrap text-xs tabular-nums">
                      {seconds} s
                    </span>
                  )}
                </FieldLabel>
              ))}
            </RadioGroup>

            {isCustom && (
              <Field
                orientation="horizontal"
                className="flex-wrap justify-between rounded-xl border border-border bg-muted p-3"
              >
                <FieldLabel htmlFor="custom-seconds">Segundos por acorde</FieldLabel>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Diminuir um segundo"
                    disabled={!canDecrease}
                    onClick={decreaseSeconds}
                  >
                    <Minus aria-hidden="true" />
                  </Button>
                  <Input
                    id="custom-seconds"
                    type="number"
                    inputMode="numeric"
                    min={MIN_SECONDS}
                    max={MAX_SECONDS}
                    step={1}
                    value={customSecondsInput}
                    onChange={handleCustomSecondsChange}
                    onBlur={handleCustomSecondsBlur}
                    className="w-14 appearance-none px-1 text-center tabular-nums [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Aumentar um segundo"
                    disabled={!canIncrease}
                    onClick={increaseSeconds}
                  >
                    <Plus aria-hidden="true" />
                  </Button>
                </div>
              </Field>
            )}
          </FieldSet>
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
