import { useEffect, useState } from "react";
import { normalizeAnswer } from "@/features/exercises/normalize-answer";
import { drawQuestion, naturalNotes, type Question } from "./question";

type Feedback =
  | "idle"
  | "invalid"
  | "not-natural"
  | "incorrect"
  | "correct"
  | "revealed";

const naturalNoteSymbols = new Map(
  naturalNotes.flatMap<[string, string]>(({ name, symbol }) => [
    [normalizeAnswer(name), symbol],
    [normalizeAnswer(symbol), symbol],
  ]),
);

const nonNaturalAnswer =
  /^(?:do|re|mi|fa|sol|la|si|[a-g])?(?:[#♯b♭+°º]|sustenido|bemol|dim|aug)+m?$/u;

function isNonNaturalNote(value: string) {
  const compactValue = value.replace(/\s+/gu, "");
  return nonNaturalAnswer.test(compactValue);
}

export function usePreviousOrNext() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const isBefore = question?.direction === "before";
  const isCorrect = feedback === "correct";
  const isIncorrect = feedback === "incorrect";
  const isRevealed = feedback === "revealed";

  useEffect(() => {
    setQuestion(drawQuestion());
  }, []);

  function nextQuestion() {
    setQuestion(drawQuestion());
    setFeedback("idle");
  }

  function submitAnswer(answer: string) {
    if (!question || isCorrect || isRevealed) return;

    const normalizedAnswer = normalizeAnswer(answer);
    if (!normalizedAnswer) return;

    const submittedSymbol = naturalNoteSymbols.get(normalizedAnswer);
    if (!submittedSymbol) {
      const invalidNoteFeedback = isNonNaturalNote(normalizedAnswer) ? "not-natural" : "invalid";
      setFeedback(invalidNoteFeedback);
      return;
    }

    if (submittedSymbol === question.answer.symbol) {
      setFeedback("correct");
      return;
    }

    setFeedback("incorrect");
  }

  function revealAnswer() {
    if (isIncorrect) setFeedback("revealed");
  }

  return {
    question,
    feedback,
    isBefore,
    isCorrect,
    isIncorrect,
    isRevealed,
    submitAnswer,
    revealAnswer,
    nextQuestion,
  };
}
