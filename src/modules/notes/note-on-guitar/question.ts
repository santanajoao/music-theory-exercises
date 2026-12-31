import { pickRandom, pickRandomIndex } from "@/modules/shared/utils/pick-random";
import { CHROMATIC_NOTES, type NoteNotations } from "../utils/chromatic-notes";

export interface GuitarString {
  name: string;
  openSemitoneIndex: number;
}

export const GUITAR_STRINGS: readonly GuitarString[] = [
  { name: "E", openSemitoneIndex: 4 },
  { name: "B", openSemitoneIndex: 11 },
  { name: "G", openSemitoneIndex: 7 },
  { name: "D", openSemitoneIndex: 2 },
  { name: "A", openSemitoneIndex: 9 },
  { name: "E", openSemitoneIndex: 4 },
];

export const GUITAR_FRETS = [1, 2, 3, 4, 5, 6, 7] as const;
export const GUITAR_DRAW_FRETS = [0, ...GUITAR_FRETS] as const;

export interface NoteOnGuitarQuestion {
  stringIndex: number;
  fret: number;
  semitoneIndex: number;
  answers: NoteNotations;
}

export function drawQuestion(): NoteOnGuitarQuestion {
  const stringIndex = pickRandomIndex(GUITAR_STRINGS.length);
  const fret = pickRandom([...GUITAR_DRAW_FRETS]);
  const guitarString = GUITAR_STRINGS[stringIndex];
  const semitoneIndex = (guitarString.openSemitoneIndex + fret) % CHROMATIC_NOTES.length;

  return {
    stringIndex,
    fret,
    semitoneIndex,
    answers: CHROMATIC_NOTES[semitoneIndex],
  };
}
