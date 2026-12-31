import { normalizeNoteAnswer } from "../utils/normalize-note-answer";

export const DIRECTION = {
  BEFORE: "before",
  AFTER: "after",
} as const;

export type Direction = (typeof DIRECTION)[keyof typeof DIRECTION];

export interface NaturalNote {
  name: string;
  notation: string;
}

export const NATURAL_NOTES: readonly NaturalNote[] = [
  { name: "Dó", notation: "C" },
  { name: "Ré", notation: "D" },
  { name: "Mi", notation: "E" },
  { name: "Fá", notation: "F" },
  { name: "Sol", notation: "G" },
  { name: "Lá", notation: "A" },
  { name: "Si", notation: "B" },
];

export function getNaturalNoteAnswer(
  referenceIndex: number,
  direction: Direction,
): NaturalNote {
  const noteCount = NATURAL_NOTES.length;
  const offset = direction === DIRECTION.BEFORE ? -1 : 1;
  const answerIndex = (referenceIndex + offset + noteCount) % noteCount;
  return NATURAL_NOTES[answerIndex];
}

const naturalNoteNotationByAnswer = new Map(
  NATURAL_NOTES.flatMap<[string, string]>(({ name, notation }) => [
    [normalizeNoteAnswer(name), notation],
    [normalizeNoteAnswer(notation), notation],
  ]),
);

const nonNaturalAnswer =
  /^(?:do|re|mi|fa|sol|la|si|[a-g])?(?:[#♯b♭+°º]|sustenido|bemol|dim|aug)+m?$/u;

export function isNonNaturalNote(value: string) {
  const compactValue = value.replace(/\s+/gu, "");
  return nonNaturalAnswer.test(compactValue);
}

export function getNaturalNoteNotation(answer: string) {
  return naturalNoteNotationByAnswer.get(answer);
}
