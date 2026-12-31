import { NoteChip } from "@/modules/exercises/components/note-chip";
import { cn } from "@/modules/shadcn/lib/utils";

const FRETS = [1, 2, 3, 4, 5];
const STRINGS = [
  { note: "E4", style: "h-px bg-foreground/50" },
  { note: "B3", style: "h-px bg-foreground/60" },
  { note: "G3", style: "h-px bg-foreground/70" },
  { note: "D3", style: "h-px bg-foreground/80" },
  { note: "A2", style: "h-0.5 bg-foreground/90" },
  { note: "E2", style: "h-0.5 bg-foreground" },
];

export function GuitarExercisePreview() {
  return (
    <>
      <div className="flex h-10 w-36 shrink-0">
        <div className="w-1.5 shrink-0 bg-foreground" />
        <div className="relative flex-1 overflow-hidden rounded-r-sm border border-l-0 border-border bg-card">
          <div className="absolute inset-0 grid grid-cols-5 divide-x divide-border">
            {FRETS.map((fret) => (
              <div key={fret} />
            ))}
          </div>
          <div className="absolute inset-0 grid grid-rows-6 items-center">
            {STRINGS.map(({ note, style }) => (
              <div key={note} className={cn("w-full", style)} />
            ))}
          </div>
          <div className="absolute inset-0 grid grid-cols-5 grid-rows-6 place-items-center">
            <div className="col-start-3 row-start-5 size-2.5 rounded-full border border-card bg-primary" />
          </div>
        </div>
      </div>
      <span>→</span>
      <NoteChip>?</NoteChip>
    </>
  );
}
