"use client";

import { ArrowLeft, ArrowRight, Settings } from "lucide-react";
import Link from "next/link";
import { PianoKeyboard } from "@/modules/exercises/components/piano-keyboard";
import { cn } from "@/modules/shadcn/lib/utils";
import { Badge } from "@/modules/shadcn/ui/badge";
import { Button, buttonVariants } from "@/modules/shadcn/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/modules/shadcn/ui/field";
import { Input } from "@/modules/shadcn/ui/input";
import { NoteAnswerFeedback } from "@/modules/notes/components/note-answer-feedback";
import { NOTE_FEEDBACK } from "@/modules/notes/constants/note-feedback";
import { ROUTES } from "@/modules/shared/constants/routes";
import { useIdentifyTriad } from "./use-identify-triad";

const ERROR_MESSAGES = {
  [NOTE_FEEDBACK.INVALID]: null,
  [NOTE_FEEDBACK.INCORRECT]: "Resposta incorreta. Tente outra vez ou veja a resposta.",
  [NOTE_FEEDBACK.IDLE]: null,
  [NOTE_FEEDBACK.CORRECT]: null,
  [NOTE_FEEDBACK.REVEALED]: null,
};

export function IdentifyTriadPracticeScreen() {
  const {
    question,
    feedback,
    isCorrect,
    isIncorrect,
    isRevealed,
    isAnswerKnown,
    answer,
    handleAnswerChange,
    handleSubmit,
    handleNextQuestion,
    revealAnswer,
  } = useIdentifyTriad();

  const errorMessage = ERROR_MESSAGES[feedback];
  const hasError = errorMessage !== null;
  const highlightedKeys = question?.highlightedKeys ?? [];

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
        <div className="grow">
          <h1 className="text-xl font-bold tracking-tight">Qual é a tríade?</h1>
          <p className="text-sm text-muted-foreground">Acordes · Piano</p>
        </div>
        <Link
          href={ROUTES.IDENTIFY_TRIAD_SETTINGS}
          aria-label="Configurar exercício"
          title="Configurar exercício"
          className={buttonVariants({ variant: "outline", size: "icon-lg" })}
        >
          <Settings aria-hidden="true" />
        </Link>
      </header>

      <section
        aria-label="Pergunta"
        aria-live="polite"
        aria-busy={!question}
        className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xs"
      >
        <Badge variant="outline" className="w-fit border-primary/40 text-primary">
          3 notas
        </Badge>
        <div className="flex flex-col gap-3 rounded-lg bg-muted p-4">
          <PianoKeyboard
            mode="exercise"
            range="C1-G2"
            highlightedKeys={highlightedKeys}
          />
          <p className="text-center text-sm text-muted-foreground">
            Qual tríade está destacada no teclado?
          </p>
        </div>
      </section>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FieldGroup>
          <Field className="gap-1" data-invalid={hasError || undefined}>
            <FieldLabel htmlFor="triad-answer">Sua resposta</FieldLabel>
            <Input
              id="triad-answer"
              name="answer"
              value={answer}
              onChange={handleAnswerChange}
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Ex: Cm, F#dim ou Csus4"
              aria-describedby={hasError ? "triad-answer-hint answer-error" : "triad-answer-hint"}
              aria-invalid={hasError}
              required
              disabled={!question}
              readOnly={isAnswerKnown}
              className={cn("h-11 px-3", isCorrect && "border-green-700 dark:border-green-400")}
            />
            <FieldDescription id="triad-answer-hint">
              Digite a cifra da tríade.
            </FieldDescription>
          </Field>
        </FieldGroup>

        <NoteAnswerFeedback
          errorMessage={errorMessage}
          isCorrect={isCorrect}
          isRevealed={isRevealed}
          expected={question?.expected ?? ""}
        />

        {isAnswerKnown ? (
          <Button ref={(button) => button?.focus()} type="button" size="lg" onClick={handleNextQuestion}>
            Próxima
            <ArrowRight aria-hidden="true" data-icon="inline-end" />
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button type="submit" size="lg" className="flex-1" disabled={!question}>
              Responder
            </Button>
            {isIncorrect && (
              <Button type="button" variant="secondary" size="lg" onClick={revealAnswer}>
                Ver resposta
              </Button>
            )}
          </div>
        )}
      </form>
    </main>
  );
}
