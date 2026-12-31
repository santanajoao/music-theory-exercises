import { type ChangeEvent, type SubmitEvent, useEffect, useState } from "react";
import { NOTE_FEEDBACK, type NoteFeedback } from "@/modules/notes/constants/note-feedback";
import { formatNoteInput } from "@/modules/notes/utils/format-note-input";
import { useIdentifyTriadContext } from "../practice-context";
import { isChordAnswerCorrect } from "../question";

export function useIdentifyTriad() {
  const { settings, question, nextQuestion } = useIdentifyTriadContext();
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<NoteFeedback>(NOTE_FEEDBACK.IDLE);
  const isCorrect = feedback === NOTE_FEEDBACK.CORRECT;
  const isIncorrect = feedback === NOTE_FEEDBACK.INCORRECT;
  const isRevealed = feedback === NOTE_FEEDBACK.REVEALED;
  const isAnswerKnown = isCorrect || isRevealed;

  useEffect(() => {
    if (!question) nextQuestion(settings);
  }, [nextQuestion, question, settings]);

  function handleNextQuestion() {
    setAnswer("");
    setFeedback(NOTE_FEEDBACK.IDLE);
    nextQuestion();
  }

  function handleAnswerChange(event: ChangeEvent<HTMLInputElement>) {
    setAnswer(formatNoteInput(event.currentTarget));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question || isAnswerKnown || !answer.trim()) return;

    const isCorrectAnswer = isChordAnswerCorrect(answer, question.answers);
    setFeedback(isCorrectAnswer ? NOTE_FEEDBACK.CORRECT : NOTE_FEEDBACK.INCORRECT);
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
