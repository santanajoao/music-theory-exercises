"use client";

import { ArrowLeft, ArrowRight, Hand, Settings, Timer } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/modules/shadcn/ui/badge";
import { Button, buttonVariants } from "@/modules/shadcn/ui/button";
import { Progress } from "@/modules/shadcn/ui/progress";
import { ROUTES } from "@/modules/shared/constants/routes";
import { useChordPractice } from "./use-chord-practice";

export function ChordPracticeScreen() {
  const { currentChord, intervalSeconds, countdown, nextChord } = useChordPractice();
  const isAutomatic = intervalSeconds !== null;
  const ModeIcon = isAutomatic ? Timer : Hand;
  const modeLabel = isAutomatic ? `Automática · ${intervalSeconds} s` : "Manual";

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 pt-8 pb-6">
      <header className="flex items-center gap-3">
        <Link
          href={ROUTES.CHORDS}
          aria-label="Voltar para os exercícios de acordes"
          className={buttonVariants({ variant: "outline", size: "icon-lg" })}
        >
          <ArrowLeft aria-hidden="true" />
        </Link>
        <h1 className="grow text-xl font-bold tracking-tight">Montar e tocar acordes</h1>
        <Link
          href={ROUTES.BUILD_AND_SWITCH_CHORDS_SETTINGS}
          aria-label="Configurar exercício"
          title="Configurar exercício"
          className={buttonVariants({ variant: "outline", size: "icon-lg" })}
        >
          <Settings aria-hidden="true" />
        </Link>
      </header>

      <section
        aria-label="Acorde atual"
        className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xs"
      >
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline">
            <ModeIcon aria-hidden="true" data-icon="inline-start" />
            {modeLabel}
          </Badge>
          {countdown && (
            <span aria-hidden="true" className="text-xs text-muted-foreground tabular-nums">
              {countdown.remainingSeconds} s
            </span>
          )}
        </div>

        <div
          aria-live="polite"
          aria-busy={!currentChord}
          className="rounded-lg bg-muted p-6 text-center text-4xl font-bold text-primary"
        >
          {currentChord?.notation ?? "?"}
        </div>

        {countdown && (
          <Progress
            value={countdown.remainingPercent}
            aria-label="Tempo restante para trocar de acorde"
            aria-valuetext={`${countdown.remainingSeconds} segundos restantes`}
            className="motion-reduce:**:data-[slot=progress-indicator]:transition-none"
          />
        )}
      </section>

      <div className="flex flex-col gap-2">
        <Button
          type="button"
          size="lg"
          className="w-full"
          onClick={nextChord}
          disabled={!currentChord}
        >
          Próximo acorde
          <ArrowRight aria-hidden="true" data-icon="inline-end" />
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Monte e toque o acorde no seu instrumento.
        </p>
      </div>
    </main>
  );
}
