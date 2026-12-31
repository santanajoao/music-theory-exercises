import { cn } from "@/modules/shadcn/lib/utils";

interface KeyPair {
  white: string;
  black?: string;
}

const ONE_OCTAVE_KEY_PAIRS: readonly KeyPair[] = [
  { white: "C", black: "C#" },
  { white: "D", black: "D#" },
  { white: "E" },
  { white: "F", black: "F#" },
  { white: "G", black: "G#" },
  { white: "A", black: "A#" },
  { white: "B" },
];

const EXTENDED_KEY_PAIRS: readonly KeyPair[] = [
  ...ONE_OCTAVE_KEY_PAIRS.map((key) => ({
    white: `${key.white}1`,
    black: key.black ? `${key.black}1` : undefined,
  })),
  { white: "C2", black: "C#2" },
  { white: "D2", black: "D#2" },
  { white: "E2" },
  { white: "F2", black: "F#2" },
  { white: "G2" },
];

type KeyboardRange = "one-octave" | "C1-G2";

interface PianoKeyboardProps {
  highlightedKeys: readonly string[];
  mode: "preview" | "exercise";
  range?: KeyboardRange;
}

function describeHighlightedKey(
  highlightedKeys: readonly string[],
  keyPairs: readonly KeyPair[],
) {
  if (highlightedKeys.length !== 1) return;
  const [notation] = highlightedKeys;
  if (!notation) return;

  const whiteKeyIndex = keyPairs.findIndex(({ white }) => white === notation);
  if (whiteKeyIndex !== -1) {
    return `Tecla branca destacada na posição ${whiteKeyIndex + 1}, contando da esquerda para a direita.`;
  }

  const blackKeyIndex = keyPairs.findIndex(({ black }) => black === notation);
  if (blackKeyIndex !== -1) {
    return `Tecla preta destacada entre as teclas brancas ${blackKeyIndex + 1} e ${blackKeyIndex + 2}, contando da esquerda para a direita.`;
  }
}

function isKeyHighlighted(highlightedKeys: readonly string[], keyId: string) {
  return highlightedKeys.some(
    (highlightedKey) =>
      highlightedKey === keyId || highlightedKey === keyId.replace(/\d+$/u, ""),
  );
}

export function PianoKeyboard({
  highlightedKeys,
  mode,
  range = "one-octave",
}: PianoKeyboardProps) {
  const isExercise = mode === "exercise";
  const keyPairs = range === "C1-G2" ? EXTENDED_KEY_PAIRS : ONE_OCTAVE_KEY_PAIRS;
  const description = isExercise
    ? describeHighlightedKey(highlightedKeys, keyPairs)
    : undefined;

  return (
    <>
      <div
        role="img"
        aria-label="Teclado de piano"
        aria-describedby={description ? "piano-key-description" : undefined}
        className={cn(
          "isolate grid divide-x divide-border overflow-hidden rounded-sm border border-border bg-card",
          keyPairs.length === 7 ? "grid-cols-7" : "grid-cols-12",
          isExercise ? "h-32 w-full" : "h-10 w-36 shrink-0",
        )}
      >
        {keyPairs.map(({ white, black }) => {
          const isWhiteHighlighted = isKeyHighlighted(highlightedKeys, white);
          const isBlackHighlighted = black
            ? isKeyHighlighted(highlightedKeys, black)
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
