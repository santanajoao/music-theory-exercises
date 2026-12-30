import { type ChangeEvent, type SubmitEvent, useEffect, useState } from "react";
import { normalizeAnswer } from "@/features/exercises/normalize-answer";
import { formatNoteInput } from "../format-note-input";
import { NOTE_FEEDBACK, type NoteFeedback } from "../note-feedback";
import {
  DIRECTION,
  drawQuestion,
  getChromaticNoteSymbol,
  type ToneAndSemitoneQuestion,
} from "./question";

export function useToneAndSemitone() {
  const [question, setQuestion] = useState<ToneAndSemitoneQuestion | null>(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<NoteFeedback>(NOTE_FEEDBACK.IDLE);
  const isUp = question?.direction === DIRECTION.UP;
  const isCorrect = feedback === NOTE_FEEDBACK.CORRECT;
  const isIncorrect = feedback === NOTE_FEEDBACK.INCORRECT;
  const isRevealed = feedback === NOTE_FEEDBACK.REVEALED;

  useEffect(() => {
    setQuestion(drawQuestion());
  }, []);

  function handleNextQuestion() {
    setAnswer("");
    setQuestion(drawQuestion());
    setFeedback(NOTE_FEEDBACK.IDLE);
  }

  function handleAnswerChange(event: ChangeEvent<HTMLInputElement>) {
    setAnswer(formatNoteInput(event.currentTarget));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question || isCorrect || isRevealed) return;

    const normalizedAnswer = normalizeAnswer(answer);
    if (!normalizedAnswer) return;

    const submittedSymbol = getChromaticNoteSymbol(normalizedAnswer);
    if (!submittedSymbol) {
      setFeedback(NOTE_FEEDBACK.INVALID);
      return;
    }

    const expectedSymbol = getChromaticNoteSymbol(normalizeAnswer(question.answer.symbol));
    if (submittedSymbol === expectedSymbol) {
      setFeedback(NOTE_FEEDBACK.CORRECT);
      return;
    }

    setFeedback(NOTE_FEEDBACK.INCORRECT);
  }

  function revealAnswer() {
    if (isIncorrect) setFeedback(NOTE_FEEDBACK.REVEALED);
  }

  return {
    question,
    isUp,
    feedback,
    isCorrect,
    isIncorrect,
    isRevealed,
    answer,
    handleAnswerChange,
    handleSubmit,
    handleNextQuestion,
    revealAnswer,
  };
}
