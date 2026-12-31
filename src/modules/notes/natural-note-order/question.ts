import { pickRandom, pickRandomIndex } from "@/modules/shared/utils/pick-random";
import { pickRandomNoteLabel } from "../utils/pick-random-note-label";
import {
  DIRECTION,
  getNaturalNoteAnswer,
  NATURAL_NOTES,
  type Direction,
  type NaturalNote,
} from "./natural-notes";

export { DIRECTION } from "./natural-notes";
export type { Direction } from "./natural-notes";

export interface NaturalNoteOrderQuestion {
  direction: Direction;
  reference: string;
  answer: NaturalNote;
}

export function drawQuestion(): NaturalNoteOrderQuestion {
  const referenceIndex = pickRandomIndex(NATURAL_NOTES.length);
  const direction = pickRandom([DIRECTION.BEFORE, DIRECTION.AFTER]);
  const reference = NATURAL_NOTES[referenceIndex];

  return {
    direction,
    reference: pickRandomNoteLabel(reference),
    answer: getNaturalNoteAnswer(referenceIndex, direction),
  };
}
