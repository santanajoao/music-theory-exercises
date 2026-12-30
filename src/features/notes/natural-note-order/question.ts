import { normalizeAnswer } from "@/features/exercises/normalize-answer";
import { pickRandom } from "@/lib/pick-random";
import { pickRandomNoteLabel } from "../pick-random-note-label";

export const DIRECTION = {
  BEFORE: "before",
  AFTER: "after",
} as const;

type Direction = (typeof DIRECTION)[keyof typeof DIRECTION];

interface NaturalNote {
  name: string;
  symbol: string;
}

export interface NaturalNoteOrderQuestion {
  direction: Direction;
  reference: string;
  answer: NaturalNote;
}

const naturalNotes: NaturalNote[] = [
  { name: "Dó", symbol: "C" },
  { name: "Ré", symbol: "D" },
  { name: "Mi", symbol: "E" },
  { name: "Fá", symbol: "F" },
  { name: "Sol", symbol: "G" },
  { name: "Lá", symbol: "A" },
  { name: "Si", symbol: "B" },
];

export function drawQuestion(): NaturalNoteOrderQuestion {
  const count = naturalNotes.length;
  const index = Math.floor(Math.random() * count);
  const direction = pickRandom([DIRECTION.BEFORE, DIRECTION.AFTER]);
  const offset = direction === DIRECTION.BEFORE ? -1 : 1;
  const reference = naturalNotes[index];
  const answer = naturalNotes[(index + offset + count) % count];

  return {
    direction,
    reference: pickRandomNoteLabel(reference),
    answer,
  };
}

const naturalNoteSymbols = new Map(
  naturalNotes.flatMap<[string, string]>(({ name, symbol }) => [
    [normalizeAnswer(name), symbol],
    [normalizeAnswer(symbol), symbol],
  ]),
);

const nonNaturalAnswer =
  /^(?:do|re|mi|fa|sol|la|si|[a-g])?(?:[#♯b♭+°º]|sustenido|bemol|dim|aug)+m?$/u;

export function isNonNaturalNote(value: string) {
  const compactValue = value.replace(/\s+/gu, "");
  return nonNaturalAnswer.test(compactValue);
}

export function getNaturalNoteSymbol(answer: string) {
  return naturalNoteSymbols.get(answer);
}
