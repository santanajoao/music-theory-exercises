import { NoteChip } from "@/modules/exercises/components/note-chip";
import { PianoKeyboard } from "@/modules/exercises/components/piano-keyboard";

interface PianoExercisePreviewProps {
  highlightedKeys: readonly string[];
}

export function PianoExercisePreview({
  highlightedKeys,
}: PianoExercisePreviewProps) {
  return (
    <>
      <PianoKeyboard mode="preview" highlightedKeys={highlightedKeys} />
      <span>→</span>
      <NoteChip>?</NoteChip>
    </>
  );
}
