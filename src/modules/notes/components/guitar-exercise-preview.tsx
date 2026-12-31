import { NoteChip } from "@/modules/exercises/components/note-chip";
import { cn } from "@/modules/shadcn/lib/utils";

const FRETS = [1, 2, 3, 4, 5];
const STRINGS = [
  { note: "E4", thickness: "h-[0.5px]" },
  { note: "B3", thickness: "h-[0.75px]" },
  { note: "G3", thickness: "h-[0.875px]" },
  { note: "D3", thickness: "h-px" },
  { note: "A2", thickness: "h-[1.25px]" },
  { note: "E2", thickness: "h-[1.5px]" },
];

export function GuitarExercisePreview() {
  return (
    <>
      <div className="flex h-10 w-36 shrink-0">
        <div className="w-1.5 shrink-0 rounded-sm bg-card-foreground" />
        <div className="relative flex-1 overflow-hidden rounded-r-sm border border-l-0 border-border bg-card">
          <div className="absolute inset-0 grid grid-cols-5 divide-x divide-card-foreground/25">
            {FRETS.map((fret) => (
              <div key={fret} />
            ))}
          </div>
          <div className="absolute inset-0 grid grid-rows-6 items-center">
            {STRINGS.map(({ note, thickness }) => (
              <div
                key={note}
                className={cn("w-full bg-card-foreground", thickness)}
              />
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
