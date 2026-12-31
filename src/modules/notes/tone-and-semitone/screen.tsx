"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/modules/shadcn/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/modules/shadcn/ui/field";
import { Input } from "@/modules/shadcn/ui/input";
import { ROUTES } from "@/modules/shared/constants/routes";
import { cn } from "@/modules/shadcn/lib/utils";
import { NoteAnswerFeedback } from "../components/note-answer-feedback";
import { NOTE_FEEDBACK } from "../constants/note-feedback";
import type { ToneAndSemitoneQuestion } from "./question";
import { useToneAndSemitone } from "./use-tone-and-semitone";

const ERROR_MESSAGES = {
  [NOTE_FEEDBACK.INVALID]: "Ops, essa não parece ser uma nota aceita. Confira o que você digitou.",
  [NOTE_FEEDBACK.INCORRECT]: "Resposta incorreta. Tente outra vez ou veja a resposta.",
  [NOTE_FEEDBACK.IDLE]: null,
  [NOTE_FEEDBACK.CORRECT]: null,
  [NOTE_FEEDBACK.REVEALED]: null,
};

function formatExpectedAnswer(question: ToneAndSemitoneQuestion) {
  const { answer, alternateAnswer } = question;
  const preferred = `${answer.name} (${answer.notation})`;
  if (!alternateAnswer) return preferred;
  return `${preferred} ou ${alternateAnswer.name} (${alternateAnswer.notation})`;
}

export function ToneAndSemitoneScreen() {
  const {
    question,
    isUp,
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
  } = useToneAndSemitone();

  const DirectionIcon = isUp ? ArrowUp : ArrowDown;
  const distanceLabel = question?.semitones === 1 ? "1 semitom" : "1 tom";
  const directionLabel = isUp ? "Acima" : "Abaixo";
  const questionText = question
    ? `Qual nota está ${distanceLabel} ${directionLabel.toLowerCase()} de ${question.reference}?`
    : "";
  const errorMessage = ERROR_MESSAGES[feedback];
  const hasError = errorMessage !== null;
  const expected = question ? formatExpectedAnswer(question) : "";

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
        <h1 className="text-xl font-bold tracking-tight">Suba ou desça semitons</h1>
      </header>

      <section
        aria-label="Pergunta"
        aria-live="polite"
        aria-busy={!question}
        className="flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xs"
      >
        <div className={cn("flex flex-wrap gap-1", !question && "invisible")}>
          {question && (
            <span className="inline-flex items-center rounded-full border border-primary/40 px-2 py-1 text-xs font-medium text-primary">
              {distanceLabel}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 px-2 py-1 text-xs font-medium text-primary">
            <DirectionIcon aria-hidden="true" className="size-3" />
            {directionLabel}
          </span>
        </div>
        <div className="flex w-full flex-col gap-2 rounded-lg bg-muted p-5 text-center">
          <span aria-hidden="true" className="text-4xl font-bold text-primary">
            {question?.reference ?? "?"}
          </span>
          <p className="min-h-5 text-sm text-muted-foreground">
            {questionText}
          </p>
        </div>
      </section>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FieldGroup>
          <Field className="gap-1" data-invalid={hasError || undefined}>
            <FieldLabel htmlFor="note-answer">
              Sua resposta
            </FieldLabel>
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
              placeholder="Nome ou cifra, com # ou b"
              aria-describedby={hasError ? "answer-error" : undefined}
              aria-invalid={hasError}
              required
              disabled={!question}
              readOnly={isAnswerKnown}
              className={cn(
                "h-11 px-3",
                isCorrect && "border-green-700 dark:border-green-400",
              )}
            />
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
