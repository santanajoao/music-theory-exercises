import { normalizeAnswer } from "@/features/exercises/normalize-answer";
import { pickRandom } from "@/lib/pick-random";
import { pickRandomNoteLabel } from "../pick-random-note-label";

export const DIRECTION = {
  UP: "up",
  DOWN: "down",
} as const;

type Direction = (typeof DIRECTION)[keyof typeof DIRECTION];

interface NoteSpelling {
  name: string;
  symbol: string;
}

export interface ToneAndSemitoneQuestion {
  direction: Direction;
  semitones: number;
  reference: string;
  answer: NoteSpelling;
  alternateAnswer?: NoteSpelling;
}

const CHROMATIC_NOTES: [NoteSpelling, ...NoteSpelling[]][] = [
  [{ name: "Dó", symbol: "C" }, { name: "Si#", symbol: "B#" }],
  [{ name: "Dó#", symbol: "C#" }, { name: "Réb", symbol: "Db" }],
  [{ name: "Ré", symbol: "D" }],
  [{ name: "Ré#", symbol: "D#" }, { name: "Mib", symbol: "Eb" }],
  [{ name: "Mi", symbol: "E" }, { name: "Fáb", symbol: "Fb" }],
  [{ name: "Fá", symbol: "F" }, { name: "Mi#", symbol: "E#" }],
  [{ name: "Fá#", symbol: "F#" }, { name: "Solb", symbol: "Gb" }],
  [{ name: "Sol", symbol: "G" }],
  [{ name: "Sol#", symbol: "G#" }, { name: "Láb", symbol: "Ab" }],
  [{ name: "Lá", symbol: "A" }],
  [{ name: "Lá#", symbol: "A#" }, { name: "Sib", symbol: "Bb" }],
  [{ name: "Si", symbol: "B" }, { name: "Dób", symbol: "Cb" }],
];

function normalizeNote(value: string) {
  return value
    .replace(/\s+/gu, "")
    .replace(/♯|sustenido/gu, "#")
    .replace(/♭|bemol/gu, "b");
}

const noteSymbols = new Map(
  CHROMATIC_NOTES.flatMap(([primary, ...alternatives]) =>
    [primary, ...alternatives].flatMap<[string, string]>(({ name, symbol }) => [
      [normalizeAnswer(name), primary.symbol],
      [normalizeAnswer(symbol), primary.symbol],
    ]),
  ),
);

function prefersFlat(
  reference: NoteSpelling,
  direction: Direction,
  semitones: number,
) {
  if (reference.symbol.endsWith("b")) return true;
  if (reference.symbol.endsWith("#")) return false;
  if (semitones === 1) return direction === DIRECTION.UP;
  return direction === DIRECTION.DOWN;
}

export function drawQuestion(): ToneAndSemitoneQuestion {
  const count = CHROMATIC_NOTES.length;
  const index = Math.floor(Math.random() * count);
  const semitones = pickRandom([1, 2]);
  const direction = pickRandom([DIRECTION.UP, DIRECTION.DOWN]);
  const offset = direction === DIRECTION.UP ? semitones : -semitones;
  const [reference, alternativeReference] = CHROMATIC_NOTES[index];
  const [answer, alternateAnswer] =
    CHROMATIC_NOTES[(index + offset + count) % count];

  const spelling =
    reference.symbol.includes("#") && alternativeReference
      ? pickRandom([reference, alternativeReference])
      : reference;

  const preferFlat = prefersFlat(spelling, direction, semitones);
  const flatAnswer = answer.symbol.endsWith("#") ? alternateAnswer : undefined;

  return {
    direction,
    semitones,
    reference: pickRandomNoteLabel(spelling),
    answer: preferFlat && flatAnswer ? flatAnswer : answer,
    alternateAnswer: preferFlat && flatAnswer ? answer : flatAnswer,
  };
}

export function getChromaticNoteSymbol(answer: string) {
  return noteSymbols.get(normalizeNote(answer));
}
