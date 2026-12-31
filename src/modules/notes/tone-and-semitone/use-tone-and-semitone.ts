import { type ChangeEvent, type SubmitEvent, useEffect, useState } from "react";
import { NOTE_FEEDBACK, type NoteFeedback } from "../constants/note-feedback";
import { getSemitoneIndexForAnswer } from "../utils/chromatic-notes";
import { formatNoteInput } from "../utils/format-note-input";
import {
  DIRECTION,
  drawQuestion,
  type ToneAndSemitoneQuestion,
} from "./question";

export function useToneAndSemitone() {
  const [question, setQuestion] = useState<ToneAndSemitoneQuestion | null>(
    null,
  );
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<NoteFeedback>(NOTE_FEEDBACK.IDLE);
  const isUp = question?.direction === DIRECTION.UP;
  const isCorrect = feedback === NOTE_FEEDBACK.CORRECT;
  const isIncorrect = feedback === NOTE_FEEDBACK.INCORRECT;
  const isRevealed = feedback === NOTE_FEEDBACK.REVEALED;

  const isAnswerKnown = isCorrect || isRevealed;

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
    if (!question || isAnswerKnown || !answer) return;

    const submittedSemitoneIndex = getSemitoneIndexForAnswer(answer);
    if (submittedSemitoneIndex === undefined) {
      setFeedback(NOTE_FEEDBACK.INVALID);
      return;
    }

    if (submittedSemitoneIndex === question.answerSemitoneIndex) {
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
    isAnswerKnown,
    answer,
    handleAnswerChange,
    handleSubmit,
    handleNextQuestion,
    revealAnswer,
  };
}
