import {
  pickRandom,
  pickRandomIndex,
} from "@/modules/shared/utils/pick-random";
import {
  CHROMATIC_NOTES,
  type NoteNotation,
  type NoteNotations,
} from "../utils/chromatic-notes";
import { pickRandomNoteLabel } from "../utils/pick-random-note-label";

export const DIRECTION = {
  UP: "up",
  DOWN: "down",
} as const;

type Direction = (typeof DIRECTION)[keyof typeof DIRECTION];

interface AnswerNotations {
  answer: NoteNotation;
  alternateAnswer?: NoteNotation;
}

export interface ToneAndSemitoneQuestion extends AnswerNotations {
  direction: Direction;
  semitones: number;
  reference: string;
  answerSemitoneIndex: number;
}

// Flat = bemol.
function prefersFlat(
  reference: NoteNotation,
  direction: Direction,
  semitones: number,
) {
  if (reference.notation.endsWith("b")) return true;
  if (reference.notation.endsWith("#")) return false;
  if (semitones === 1) return direction === DIRECTION.UP;
  return direction === DIRECTION.DOWN;
}

function pickReferenceNotation([primary, alternate]: NoteNotations) {
  if (alternate && primary.notation.endsWith("#")) {
    return pickRandom([primary, alternate]);
  }

  return primary;
}

function getAnswerNotations(
  [primary, alternate]: NoteNotations,
  preferFlat: boolean,
): AnswerNotations {
  if (!alternate || !primary.notation.endsWith("#")) {
    return { answer: primary };
  }

  if (preferFlat) {
    return { answer: alternate, alternateAnswer: primary };
  }

  return { answer: primary, alternateAnswer: alternate };
}

export function getAnswerSemitoneIndex(
  referenceIndex: number,
  direction: Direction,
  semitones: number,
) {
  const noteCount = CHROMATIC_NOTES.length;
  const offset = direction === DIRECTION.UP ? semitones : -semitones;
  return (referenceIndex + offset + noteCount) % noteCount;
}

export function drawQuestion(): ToneAndSemitoneQuestion {
  const referenceIndex = pickRandomIndex(CHROMATIC_NOTES.length);
  const semitones = pickRandom([1, 2]);
  const direction = pickRandom([DIRECTION.UP, DIRECTION.DOWN]);
  const answerSemitoneIndex = getAnswerSemitoneIndex(
    referenceIndex,
    direction,
    semitones,
  );

  const reference = pickReferenceNotation(CHROMATIC_NOTES[referenceIndex]);
  const preferFlat = prefersFlat(reference, direction, semitones);
  const { answer, alternateAnswer } = getAnswerNotations(
    CHROMATIC_NOTES[answerSemitoneIndex],
    preferFlat,
  );

  return {
    direction,
    semitones,
    reference: pickRandomNoteLabel(reference),
    answerSemitoneIndex,
    answer,
    alternateAnswer,
  };
}
