import { NoteChip } from "@/modules/exercises/components/note-chip";
import { cn } from "@/modules/shadcn/lib/utils";

const WHITE_KEYS = ["C", "D", "E", "F", "G", "A", "B"] as const;
const WHITE_KEYS_WITH_SHARP = new Set(["C", "D", "F", "G", "A"]);

interface PianoExercisePreviewProps {
  highlightedKeys: readonly (typeof WHITE_KEYS)[number][];
}

export function PianoExercisePreview({
  highlightedKeys,
}: PianoExercisePreviewProps) {
  return (
    <>
      <div className="isolate grid h-10 w-36 shrink-0 grid-cols-7 divide-x divide-border overflow-hidden rounded-sm border border-border bg-card">
        {WHITE_KEYS.map((note) => (
          <div
            key={note}
            className={cn(
              "relative",
              highlightedKeys.includes(note) && "bg-primary",
            )}
          >
            {WHITE_KEYS_WITH_SHARP.has(note) && (
              <div className="absolute top-0 right-0 z-10 h-6 w-2.5 translate-x-1/2 rounded-b-xs bg-foreground" />
            )}
          </div>
        ))}
      </div>
      <span>→</span>
      <NoteChip>?</NoteChip>
    </>
  );
}
