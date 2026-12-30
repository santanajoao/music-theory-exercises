import { CircleAlert, CircleCheck, Info } from "lucide-react";

interface Props {
  errorMessage: string | null;
  isCorrect: boolean;
  isRevealed: boolean;
  expected: string;
}

export function NoteAnswerFeedback({
  errorMessage,
  isCorrect,
  isRevealed,
  expected,
}: Props) {
  return (
    <div role="status" className="empty:hidden">
      {errorMessage && (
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
          Correto! {expected}.
        </p>
      )}
      {isRevealed && (
        <p className="flex items-start gap-2 rounded-md border border-border bg-muted p-3 text-sm">
          <Info aria-hidden="true" className="size-4 shrink-0 text-primary" />
          Resposta esperada: {expected}
        </p>
      )}
    </div>
  );
}
