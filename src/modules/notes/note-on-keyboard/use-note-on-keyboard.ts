import { type ChangeEvent, type SubmitEvent, useEffect, useState } from "react";
import { NOTE_FEEDBACK, type NoteFeedback } from "../constants/note-feedback";
import { getSemitoneIndexForAnswer } from "../utils/chromatic-notes";
import { formatNoteInput } from "../utils/format-note-input";
import { drawQuestion, type NoteOnKeyboardQuestion } from "./question";

export function useNoteOnKeyboard() {
  const [question, setQuestion] = useState<NoteOnKeyboardQuestion | null>(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<NoteFeedback>(NOTE_FEEDBACK.IDLE);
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

    setFeedback(
      submittedSemitoneIndex === question.semitoneIndex
        ? NOTE_FEEDBACK.CORRECT
        : NOTE_FEEDBACK.INCORRECT,
    );
  }

  function revealAnswer() {
    if (isIncorrect) setFeedback(NOTE_FEEDBACK.REVEALED);
  }

  return {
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
  };
}
