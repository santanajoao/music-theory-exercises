"use client";

import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  CircleCheck,
  Info,
} from "lucide-react";
import Link from "next/link";
import type { SubmitEvent } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { usePreviousOrNext } from "./use-previous-or-next";

const ERROR_MESSAGES = {
  invalid: "Ops, essa não parece ser uma nota. Confira o que você digitou.",
  "not-natural": "Considere apenas as notas naturais.",
  incorrect: "Resposta incorreta. Tente outra vez ou veja a resposta.",
  idle: null,
  correct: null,
  revealed: null,
};

export function PreviousOrNextNoteScreen() {
  const {
    question,
    feedback,
    isBefore,
    isCorrect,
    isIncorrect,
    isRevealed,
    submitAnswer,
    revealAnswer,
    nextQuestion,
  } = usePreviousOrNext();

  const DirectionIcon = isBefore ? ArrowLeft : ArrowRight;
  const errorMessage = ERROR_MESSAGES[feedback];
  const hasError = errorMessage !== null;
  const expected = question
    ? `${question.answer.name} (${question.answer.symbol})`
    : "";

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const answer = new FormData(event.currentTarget).get("answer");
    if (typeof answer === "string") submitAnswer(answer);
  }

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
        <h1 className="text-xl font-bold tracking-tight">Nota antes ou depois</h1>
      </header>

      <section
        aria-label="Pergunta"
        aria-live="polite"
        aria-busy={!question}
        className="flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xs"
      >
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full border border-primary/40 px-2 py-1 text-xs font-medium text-primary",
            !question && "invisible",
          )}
        >
          <DirectionIcon aria-hidden="true" className="size-3" />
          {isBefore ? "Antes" : "Depois"}
        </span>
        <div className="flex w-full flex-col gap-2 rounded-lg bg-muted p-5 text-center">
          <span aria-hidden="true" className="text-4xl font-bold text-primary">
            {question?.reference ?? "?"}
          </span>
          <p className="min-h-5 text-sm text-muted-foreground">
            {question &&
              `Qual nota vem ${isBefore ? "antes" : "depois"} de ${question.reference}?`}
          </p>
        </div>
      </section>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit} onReset={nextQuestion}>
        <div className="flex flex-col gap-1">
          <label htmlFor="note-answer" className="text-sm font-medium">
            Sua resposta
          </label>
          <input
            id="note-answer"
            name="answer"
            type="text"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="Nome da nota ou cifra"
            aria-describedby={hasError ? "answer-error" : undefined}
            aria-invalid={hasError}
            required
            disabled={!question}
            readOnly={isCorrect || isRevealed}
            className={cn(
              "h-11 w-full rounded-md border border-input bg-background px-3 text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              hasError && "border-destructive",
              isCorrect && "border-green-700 dark:border-green-400",
            )}
          />
        </div>

        <div role="status" className="empty:hidden">
          {hasError && (
            <p
              id="answer-error"
              className="flex items-start gap-2 rounded-md border border-destructive p-3 text-sm text-destructive"
            >
              <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
              {errorMessage}
            </p>
          )}
          {isCorrect && (
            <p className="flex items-start gap-2 rounded-md border border-green-700 p-3 text-sm text-green-700 dark:border-green-400 dark:text-green-400">
              <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
              Correto! {expected} é a resposta certa.
            </p>
          )}
          {isRevealed && (
            <p className="flex items-start gap-2 rounded-md border border-border bg-muted p-3 text-sm">
              <Info aria-hidden="true" className="size-4 shrink-0 text-primary" />
              Resposta esperada: {expected}
            </p>
          )}
        </div>

        {isCorrect || isRevealed ? (
          <Button type="reset" size="lg">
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
