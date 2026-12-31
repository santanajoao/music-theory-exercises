"use client";

import { ArrowLeft, ArrowRight, Piano } from "lucide-react";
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
import { ROUTES } from "@/modules/shared/constants/routes";
import { NoteAnswerFeedback } from "../components/note-answer-feedback";
import { NOTE_FEEDBACK } from "../constants/note-feedback";
import { useNoteOnKeyboard } from "./use-note-on-keyboard";

const ERROR_MESSAGES = {
  [NOTE_FEEDBACK.INVALID]:
    "Ops, essa não parece ser uma nota aceita. Confira o que você digitou.",
  [NOTE_FEEDBACK.INCORRECT]:
    "Resposta incorreta. Tente outra vez ou veja a resposta.",
  [NOTE_FEEDBACK.IDLE]: null,
  [NOTE_FEEDBACK.CORRECT]: null,
  [NOTE_FEEDBACK.REVEALED]: null,
};

export function NoteOnKeyboardScreen() {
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
  } = useNoteOnKeyboard();

  const errorMessage = ERROR_MESSAGES[feedback];
  const hasError = errorMessage !== null;
  const highlightedKeys = question ? [question.answers[0].notation] : [];
  const expected = question
    ? question.answers
        .map(({ name, notation }) => `${name} (${notation})`)
        .join(" ou ")
    : "";

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 pt-8 pb-6">
      <header className="flex items-center gap-4">
        <Link
          href={ROUTES.NOTES}
          aria-label="Voltar para os exercícios de notas"
          className={buttonVariants({ variant: "outline", size: "icon-lg" })}
        >
          <ArrowLeft aria-hidden="true" />
        </Link>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Qual é a nota?</h1>
          <p className="text-sm text-muted-foreground">Notas · Piano</p>
        </div>
      </header>

      <section
        aria-label="Pergunta"
        aria-live="polite"
        aria-busy={!question}
        className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xs"
      >
        <Badge
          variant="outline"
          className="w-fit border-primary/40 text-primary"
        >
          <Piano aria-hidden="true" data-icon="inline-start" />1 oitava
        </Badge>
        <div className="flex flex-col gap-3 rounded-lg bg-muted p-4">
          <PianoKeyboard mode="exercise" highlightedKeys={highlightedKeys} />
          <p className="text-center text-sm text-muted-foreground">
            Qual nota está destacada no teclado?
          </p>
        </div>
      </section>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FieldGroup>
          <Field className="gap-1" data-invalid={hasError || undefined}>
            <FieldLabel htmlFor="note-answer">Sua resposta</FieldLabel>
            <Input
              id="note-answer"
              name="answer"
              value={answer}
              onChange={handleAnswerChange}
              type="text"
              autoComplete="off"
              autoCapitalize="sentences"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Ex: C ou Bb"
              aria-describedby={
                hasError ? "note-answer-hint answer-error" : "note-answer-hint"
              }
              aria-invalid={hasError}
              required
              disabled={!question}
              readOnly={isAnswerKnown}
              className={cn(
                "h-11 px-3",
                isCorrect && "border-green-700 dark:border-green-400",
              )}
            />
            <FieldDescription id="note-answer-hint">
              Aceita o nome ou a cifra, com # ou b.
            </FieldDescription>
          </Field>
        </FieldGroup>

        <NoteAnswerFeedback
          errorMessage={errorMessage}
          isCorrect={isCorrect}
          isRevealed={isRevealed}
          expected={expected}
        />

        {isAnswerKnown ? (
          <Button
            ref={(button) => button?.focus()}
            type="button"
            size="lg"
            onClick={handleNextQuestion}
          >
            Próxima
            <ArrowRight aria-hidden="true" data-icon="inline-end" />
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              type="submit"
              size="lg"
              className="flex-1"
              disabled={!question}
            >
              Responder
            </Button>
            {isIncorrect && (
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={revealAnswer}
              >
                Ver resposta
              </Button>
            )}
          </div>
        )}
      </form>
    </main>
  );
}
