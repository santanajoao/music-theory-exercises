import { pickRandom, pickRandomIndex } from "@/modules/shared/utils/pick-random";
import { normalizeNoteAnswer } from "../utils/normalize-note-answer";
import { pickRandomNoteLabel } from "../utils/pick-random-note-label";

export const DIRECTION = {
  BEFORE: "before",
  AFTER: "after",
} as const;

type Direction = (typeof DIRECTION)[keyof typeof DIRECTION];

interface NaturalNote {
  name: string;
  notation: string;
}

export interface NaturalNoteOrderQuestion {
  direction: Direction;
  reference: string;
  answer: NaturalNote;
}

const naturalNotes: NaturalNote[] = [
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
  const noteCount = naturalNotes.length;
  const offset = direction === DIRECTION.BEFORE ? -1 : 1;
  const answerIndex = (referenceIndex + offset + noteCount) % noteCount;
  return naturalNotes[answerIndex];
}

export function drawQuestion(): NaturalNoteOrderQuestion {
  const referenceIndex = pickRandomIndex(naturalNotes.length);
  const direction = pickRandom([DIRECTION.BEFORE, DIRECTION.AFTER]);
  const reference = naturalNotes[referenceIndex];

  return {
    direction,
    reference: pickRandomNoteLabel(reference),
    answer: getNaturalNoteAnswer(referenceIndex, direction),
  };
}

const naturalNoteNotationByAnswer = new Map(
  naturalNotes.flatMap<[string, string]>(({ name, notation }) => [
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
