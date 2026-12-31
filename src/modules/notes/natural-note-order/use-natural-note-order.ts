import { type ChangeEvent, type SubmitEvent, useEffect, useState } from "react";
import { formatNoteInput } from "../utils/format-note-input";
import { normalizeNoteAnswer } from "../utils/normalize-note-answer";
import { NOTE_FEEDBACK } from "../constants/note-feedback";
import {
  DIRECTION,
  getNaturalNoteNotation,
  isNonNaturalNote,
} from "./natural-notes";
import { drawQuestion, type NaturalNoteOrderQuestion } from "./question";

export const NATURAL_NOTE_FEEDBACK = {
  ...NOTE_FEEDBACK,
  NOT_NATURAL: "not-natural",
} as const;

type NaturalNoteFeedback =
  (typeof NATURAL_NOTE_FEEDBACK)[keyof typeof NATURAL_NOTE_FEEDBACK];

export function useNaturalNoteOrder() {
  const [question, setQuestion] = useState<NaturalNoteOrderQuestion | null>(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<NaturalNoteFeedback>(NATURAL_NOTE_FEEDBACK.IDLE);
  const isBefore = question?.direction === DIRECTION.BEFORE;
  const isCorrect = feedback === NATURAL_NOTE_FEEDBACK.CORRECT;
  const isIncorrect = feedback === NATURAL_NOTE_FEEDBACK.INCORRECT;
  const isRevealed = feedback === NATURAL_NOTE_FEEDBACK.REVEALED;

  const isAnswerKnown = isCorrect || isRevealed;

  useEffect(() => {
    setQuestion(drawQuestion());
  }, []);

  function handleNextQuestion() {
    setAnswer("");
    setQuestion(drawQuestion());
    setFeedback(NATURAL_NOTE_FEEDBACK.IDLE);
  }

  function handleAnswerChange(event: ChangeEvent<HTMLInputElement>) {
    setAnswer(formatNoteInput(event.currentTarget));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question || isAnswerKnown) return;

    const normalizedAnswer = normalizeNoteAnswer(answer);
    if (!normalizedAnswer) return;

    const submittedNotation = getNaturalNoteNotation(normalizedAnswer);
    if (!submittedNotation) {
      const invalidNoteFeedback = isNonNaturalNote(normalizedAnswer)
        ? NATURAL_NOTE_FEEDBACK.NOT_NATURAL
        : NATURAL_NOTE_FEEDBACK.INVALID;
      setFeedback(invalidNoteFeedback);
      return;
    }

    if (submittedNotation === question.answer.notation) {
      setFeedback(NATURAL_NOTE_FEEDBACK.CORRECT);
      return;
    }

    setFeedback(NATURAL_NOTE_FEEDBACK.INCORRECT);
  }

  function revealAnswer() {
    if (isIncorrect) setFeedback(NATURAL_NOTE_FEEDBACK.REVEALED);
  }

  return {
    question,
    isBefore,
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
  };
}
