import { cn } from "@/modules/shadcn/lib/utils";

interface KeyPair {
  white: string;
  black?: string;
}

const KEY_PAIRS: readonly KeyPair[] = [
  { white: "C", black: "C#" },
  { white: "D", black: "D#" },
  { white: "E" },
  { white: "F", black: "F#" },
  { white: "G", black: "G#" },
  { white: "A", black: "A#" },
  { white: "B" },
];

interface PianoKeyboardProps {
  highlightedKeys: readonly string[];
  mode: "preview" | "exercise";
}

function describeHighlightedKey(notation: string | undefined) {
  if (!notation) return;

  const whiteKeyIndex = KEY_PAIRS.findIndex(({ white }) => white === notation);
  if (whiteKeyIndex !== -1) {
    return `Tecla branca destacada na posição ${whiteKeyIndex + 1}, contando da esquerda para a direita.`;
  }

  const blackKeyIndex = KEY_PAIRS.findIndex(({ black }) => black === notation);
  if (blackKeyIndex !== -1) {
    return `Tecla preta destacada entre as teclas brancas ${blackKeyIndex + 1} e ${blackKeyIndex + 2}, contando da esquerda para a direita.`;
  }
}

export function PianoKeyboard({ highlightedKeys, mode }: PianoKeyboardProps) {
  const isExercise = mode === "exercise";
  const description = isExercise
    ? describeHighlightedKey(highlightedKeys[0])
    : undefined;

  return (
    <>
      <div
        role="img"
        aria-label="Teclado de piano"
        aria-describedby={description ? "piano-key-description" : undefined}
        className={cn(
          "isolate grid grid-cols-7 divide-x divide-border overflow-hidden rounded-sm border border-border bg-card",
          isExercise ? "h-32 w-full" : "h-10 w-36 shrink-0",
        )}
      >
        {KEY_PAIRS.map(({ white, black }) => {
          const isWhiteHighlighted = highlightedKeys.includes(white);
          const isBlackHighlighted = black
            ? highlightedKeys.includes(black)
            : false;

          return (
            <div
              key={white}
              data-key={white}
              data-highlighted={isWhiteHighlighted || undefined}
              className={cn("relative", isWhiteHighlighted && "bg-primary")}
            >
              {black && (
                <div
                  data-key={black}
                  data-highlighted={isBlackHighlighted || undefined}
                  className={cn(
                    "absolute top-0 right-0 z-10 translate-x-1/2 rounded-b-xs",
                    isExercise ? "h-20 w-3/5" : "h-6 w-2.5",
                    isBlackHighlighted ? "bg-primary" : "bg-foreground",
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
      {description && (
        <span id="piano-key-description" className="sr-only">
          {description}
        </span>
      )}
    </>
  );
}
