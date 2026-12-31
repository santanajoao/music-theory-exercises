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

const LOW_E_STRING_THICKNESS = "h-[2.25px]";

const EXERCISE_STRING_THICKNESS = [
  "h-px",
  "h-[1.25px]",
  "h-[1.5px]",
  "h-[1.75px]",
  "h-[2px]",
  LOW_E_STRING_THICKNESS,
] as const;

const HIGHLIGHTED_STRING_THICKNESS = LOW_E_STRING_THICKNESS;

const PREVIEW_FRETS = [1, 2, 3, 4, 5] as const;
const FRET_MARKERS = new Set([3, 5, 7]);

export function GuitarFretboard({ stringIndex, fret, mode }: GuitarFretboardProps) {
  const isExercise = mode === "exercise";
  const frets = isExercise ? GUITAR_FRETS : PREVIEW_FRETS;
  const showDot = stringIndex !== undefined && fret !== undefined;
  const isOpenString = fret === 0;
  const description = showDot
    ? isOpenString
      ? `Nota destacada na corda ${stringIndex + 1} solta, contando de cima para baixo.`
      : `Nota destacada na corda ${stringIndex + 1}, casa ${fret}, contando de cima para baixo.`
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
          <div
            className={cn(
              "absolute inset-0 grid divide-x divide-card-foreground/25",
              isExercise ? "grid-cols-7" : "grid-cols-5",
            )}
          >
            {frets.map((fretNumber) => (
              <div key={fretNumber} />
            ))}
          </div>
          {isExercise && (
            <div
              className="pointer-events-none absolute inset-0 grid grid-cols-7 place-items-center"
              aria-hidden="true"
            >
              {frets.map((fretNumber) => (
                <div key={fretNumber} className="flex h-full items-center justify-center">
                  {FRET_MARKERS.has(fretNumber) && (
                    <div className="size-3 rounded-full bg-card-foreground/15" />
                  )}
                </div>
              ))}
            </div>
          )}
          <div className="absolute inset-0 grid grid-rows-6 items-center">
            {GUITAR_STRINGS.map((guitarString, index) => {
              const isHighlightedString = isOpenString && stringIndex === index;

              return (
                <div
                  key={`${guitarString.name}-${index}`}
                  data-string-index={index}
                  data-highlighted={isHighlightedString || undefined}
                  className={cn(
                    "w-full",
                    isHighlightedString ? "bg-primary" : "bg-card-foreground",
                    isHighlightedString
                      ? HIGHLIGHTED_STRING_THICKNESS
                      : (isExercise ? EXERCISE_STRING_THICKNESS : STRING_THICKNESS)[index],
                  )}
                />
              );
            })}
          </div>
          {showDot && !isOpenString && (
            <div
              className={cn(
                "absolute inset-0 grid grid-rows-6 place-items-center",
                isExercise ? "grid-cols-7" : "grid-cols-5",
              )}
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
