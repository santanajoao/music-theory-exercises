import { cn } from "@/modules/shadcn/lib/utils";
import { GUITAR_FRETS, GUITAR_STRINGS } from "../note-on-guitar/question";

interface GuitarFretboardProps {
  stringIndex?: number;
  fret?: number;
  mode: "preview" | "exercise";
}

const STRING_THICKNESS = [
  "h-[0.5px]",
  "h-[0.75px]",
  "h-[0.875px]",
  "h-px",
  "h-[1.25px]",
  "h-[1.5px]",
] as const;

export function GuitarFretboard({ stringIndex, fret, mode }: GuitarFretboardProps) {
  const isExercise = mode === "exercise";
  const showDot = stringIndex !== undefined && fret !== undefined;
  const description = showDot
    ? `Nota destacada na corda ${stringIndex + 1}, casa ${fret}, contando de cima para baixo.`
    : undefined;

  return (
    <>
      <div
        role="img"
        aria-label="Braço do violão"
        aria-describedby={description ? "guitar-fret-description" : undefined}
        className={cn("flex w-full", isExercise ? "h-40" : "h-10 w-36 shrink-0")}
      >
        <div className={cn("shrink-0 rounded-sm bg-card-foreground", isExercise ? "w-2" : "w-1.5")} />
        <div className="relative flex-1 overflow-hidden rounded-r-sm border border-l-0 border-border bg-card">
          <div className="absolute inset-0 grid grid-cols-5 divide-x divide-card-foreground/25">
            {GUITAR_FRETS.map((fretNumber) => (
              <div key={fretNumber} />
            ))}
          </div>
          <div className="absolute inset-0 grid grid-rows-6 items-center">
            {GUITAR_STRINGS.map((guitarString, index) => (
              <div
                key={`${guitarString.name}-${index}`}
                className={cn("w-full bg-card-foreground", STRING_THICKNESS[index])}
              />
            ))}
          </div>
          {showDot && (
            <div
              className="absolute inset-0 grid grid-cols-5 grid-rows-6 place-items-center"
              aria-hidden="true"
            >
              <div
                data-testid="guitar-note-dot"
                data-string={stringIndex + 1}
                data-fret={fret}
                className={cn(
                  "rounded-full border border-card bg-primary",
                  isExercise ? "size-4" : "size-2.5",
                )}
                style={{
                  gridColumnStart: fret,
                  gridRowStart: stringIndex + 1,
                }}
              />
            </div>
          )}
        </div>
      </div>
      {description && (
        <span id="guitar-fret-description" className="sr-only">
          {description}
        </span>
      )}
    </>
  );
}
