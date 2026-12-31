import { pickRandom } from "@/lib/pick-random";

interface NoteLabel {
  name: string;
  notation: string;
}

export function pickRandomNoteLabel(note: NoteLabel) {
  return pickRandom([note.name, note.notation]);
}
