import { pickRandom } from "@/modules/shared/utils/pick-random";

interface NoteLabel {
  name: string;
  notation: string;
}

export function pickRandomNoteLabel(note: NoteLabel) {
  return pickRandom([note.name, note.notation]);
}
