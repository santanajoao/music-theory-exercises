import { pickRandom } from "@/lib/pick-random";

interface NoteLabel {
  name: string;
  symbol: string;
}

export function pickRandomNoteLabel(note: NoteLabel) {
  return pickRandom([note.name, note.symbol]);
}
