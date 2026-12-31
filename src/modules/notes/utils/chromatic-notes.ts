import { normalizeNoteAnswer } from "./normalize-note-answer";

export interface NoteNotation {
  name: string;
  notation: string;
}

export type NoteNotations = readonly [NoteNotation, ...NoteNotation[]];

export const CHROMATIC_NOTES: readonly NoteNotations[] = [
  [
    { name: "Dó", notation: "C" },
    { name: "Si#", notation: "B#" },
  ],
  [
    { name: "Dó#", notation: "C#" },
    { name: "Réb", notation: "Db" },
  ],
  [{ name: "Ré", notation: "D" }],
  [
    { name: "Ré#", notation: "D#" },
    { name: "Mib", notation: "Eb" },
  ],
  [
    { name: "Mi", notation: "E" },
    { name: "Fáb", notation: "Fb" },
  ],
  [
    { name: "Fá", notation: "F" },
    { name: "Mi#", notation: "E#" },
  ],
  [
    { name: "Fá#", notation: "F#" },
    { name: "Solb", notation: "Gb" },
  ],
  [{ name: "Sol", notation: "G" }],
  [
    { name: "Sol#", notation: "G#" },
    { name: "Láb", notation: "Ab" },
  ],
  [{ name: "Lá", notation: "A" }],
  [
    { name: "Lá#", notation: "A#" },
    { name: "Sib", notation: "Bb" },
  ],
  [
    { name: "Si", notation: "B" },
    { name: "Dób", notation: "Cb" },
  ],
];

function normalizeChromaticAnswer(answer: string) {
  return normalizeNoteAnswer(answer)
    .replace(/\s+/gu, "")
    .replace(/♯|sustenido/gu, "#")
    .replace(/♭|bemol/gu, "b");
}

const semitoneIndexByAnswer = new Map<string, number>();

for (const [semitoneIndex, notations] of CHROMATIC_NOTES.entries()) {
  for (const { name, notation } of notations) {
    semitoneIndexByAnswer.set(normalizeChromaticAnswer(name), semitoneIndex);
    semitoneIndexByAnswer.set(
      normalizeChromaticAnswer(notation),
      semitoneIndex,
    );
  }
}

export function getSemitoneIndexForAnswer(answer: string) {
  return semitoneIndexByAnswer.get(normalizeChromaticAnswer(answer));
}
