import { pickRandom, pickRandomIndex } from "@/modules/shared/utils/pick-random";
import { normalizeNoteAnswer } from "../utils/normalize-note-answer";
import { pickRandomNoteLabel } from "../utils/pick-random-note-label";

export const DIRECTION = {
  UP: "up",
  DOWN: "down",
} as const;

type Direction = (typeof DIRECTION)[keyof typeof DIRECTION];

interface NoteNotation {
  name: string;
  notation: string;
}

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

type NoteNotations = readonly [NoteNotation, ...NoteNotation[]];

const CHROMATIC_NOTES: readonly NoteNotations[] = [
  [{ name: "Dó", notation: "C" }, { name: "Si#", notation: "B#" }],
  [{ name: "Dó#", notation: "C#" }, { name: "Réb", notation: "Db" }],
  [{ name: "Ré", notation: "D" }],
  [{ name: "Ré#", notation: "D#" }, { name: "Mib", notation: "Eb" }],
  [{ name: "Mi", notation: "E" }, { name: "Fáb", notation: "Fb" }],
  [{ name: "Fá", notation: "F" }, { name: "Mi#", notation: "E#" }],
  [{ name: "Fá#", notation: "F#" }, { name: "Solb", notation: "Gb" }],
  [{ name: "Sol", notation: "G" }],
  [{ name: "Sol#", notation: "G#" }, { name: "Láb", notation: "Ab" }],
  [{ name: "Lá", notation: "A" }],
  [{ name: "Lá#", notation: "A#" }, { name: "Sib", notation: "Bb" }],
  [{ name: "Si", notation: "B" }, { name: "Dób", notation: "Cb" }],
];

function normalizeNote(value: string) {
  return value
    .replace(/\s+/gu, "")
    .replace(/♯|sustenido/gu, "#")
    .replace(/♭|bemol/gu, "b");
}

const semitoneIndexByAnswer = new Map<string, number>();

for (const [semitoneIndex, notations] of CHROMATIC_NOTES.entries()) {
  for (const { name, notation } of notations) {
    semitoneIndexByAnswer.set(normalizeNoteAnswer(name), semitoneIndex);
    semitoneIndexByAnswer.set(normalizeNoteAnswer(notation), semitoneIndex);
  }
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

export function getSemitoneIndexForAnswer(answer: string) {
  return semitoneIndexByAnswer.get(normalizeNote(answer));
}
