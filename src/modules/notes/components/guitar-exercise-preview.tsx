import { NoteChip } from "@/modules/exercises/components/note-chip";
import { GuitarFretboard } from "@/modules/notes/components/guitar-fretboard";

export function GuitarExercisePreview() {
  return (
    <>
      <GuitarFretboard mode="preview" stringIndex={4} fret={3} />
      <span>→</span>
      <NoteChip>?</NoteChip>
    </>
  );
}
