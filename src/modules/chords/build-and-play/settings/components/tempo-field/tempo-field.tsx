import { Minus, Plus } from "lucide-react";
import { Button } from "@/modules/shadcn/ui/button";
import { Field, FieldLabel, FieldLegend, FieldSet } from "@/modules/shadcn/ui/field";
import { Input } from "@/modules/shadcn/ui/input";
import { RadioGroup, RadioGroupItem } from "@/modules/shadcn/ui/radio-group";
import {
  MAX_SECONDS,
  MIN_SECONDS,
  TEMPO,
  type Tempo,
  TEMPO_SECONDS,
} from "../../../constants/practice-settings";
import { useTempoField } from "./use-tempo-field";

const TEMPO_OPTIONS = [
  { value: TEMPO.SLOW, label: "Lento", seconds: TEMPO_SECONDS[TEMPO.SLOW] },
  { value: TEMPO.MEDIUM, label: "Médio", seconds: TEMPO_SECONDS[TEMPO.MEDIUM] },
  { value: TEMPO.FAST, label: "Rápido", seconds: TEMPO_SECONDS[TEMPO.FAST] },
  { value: TEMPO.CUSTOM, label: "Personalizado" },
];

interface TempoFieldProps {
  tempo: Tempo;
  onTempoChange: (tempo: Tempo) => void;
  customSeconds: number;
  onCustomSecondsChange: (seconds: number) => void;
}

export function TempoField({
  tempo,
  onTempoChange,
  customSeconds,
  onCustomSecondsChange,
}: TempoFieldProps) {
  const isCustom = tempo === TEMPO.CUSTOM;
  const {
    customSecondsInput,
    canDecrease,
    canIncrease,
    handleCustomSecondsChange,
    handleCustomSecondsBlur,
    decreaseSeconds,
    increaseSeconds,
  } = useTempoField(customSeconds, onCustomSecondsChange);

  return (
    <FieldSet className="gap-2">
      <FieldLegend className="mb-2">Tempo por acorde</FieldLegend>
      <RadioGroup
        aria-label="Tempo por acorde"
        value={tempo}
        onValueChange={onTempoChange}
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
  );
}
