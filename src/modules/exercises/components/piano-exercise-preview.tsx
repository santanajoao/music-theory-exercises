import { NoteChip } from "@/modules/exercises/components/note-chip";
import { PianoKeyboard } from "@/modules/exercises/components/piano-keyboard";

interface PianoExercisePreviewProps {
  highlightedKeys: readonly string[];
  range?: "one-octave" | "C1-G2";
}

export function PianoExercisePreview({
  highlightedKeys,
  range = "one-octave",
}: PianoExercisePreviewProps) {
  return (
    <>
      <PianoKeyboard mode="preview" range={range} highlightedKeys={highlightedKeys} />
      <span>→</span>
      <NoteChip>?</NoteChip>
    </>
  );
}
