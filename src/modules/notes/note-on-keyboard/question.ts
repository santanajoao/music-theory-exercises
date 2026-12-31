import { pickRandomIndex } from "@/modules/shared/utils/pick-random";
import { CHROMATIC_NOTES, type NoteNotations } from "../utils/chromatic-notes";

export interface NoteOnKeyboardQuestion {
  semitoneIndex: number;
  answers: NoteNotations;
}

export function drawQuestion(): NoteOnKeyboardQuestion {
  const semitoneIndex = pickRandomIndex(CHROMATIC_NOTES.length);

  return { semitoneIndex, answers: CHROMATIC_NOTES[semitoneIndex] };
}
