import { ArrowLeftRight, MoveVertical, Piano } from "lucide-react";
import { ExerciseList } from "@/modules/exercises/components/exercise-list";
import { NoteChip } from "@/modules/exercises/components/note-chip";
import { cn } from "@/modules/shadcn/lib/utils";
import { ROUTES } from "@/modules/shared/constants/routes";

const WHITE_KEYS = ["C", "D", "E", "F", "G", "A", "B"];
const WHITE_KEYS_WITH_SHARP = new Set(["C", "D", "F", "G", "A"]);

function PianoNotePreview() {
  return (
    <>
      <div className="isolate grid h-10 w-36 grid-cols-7 divide-x divide-border overflow-hidden rounded-sm border border-border bg-card">
        {WHITE_KEYS.map((note) => (
          <div
            key={note}
            className={cn("relative", note === "E" && "bg-primary")}
          >
            {WHITE_KEYS_WITH_SHARP.has(note) && (
              <div className="absolute top-0 right-0 z-10 h-6 w-2.5 translate-x-1/2 rounded-b-sm bg-foreground" />
            )}
          </div>
        ))}
      </div>
      <span>→</span>
      <NoteChip>?</NoteChip>
    </>
  );
}

const exercises = [
  {
    title: "Ordem das notas naturais",
    description:
      "Descubra qual nota natural vem imediatamente antes ou depois de uma nota sorteada.",
    href: ROUTES.NATURAL_NOTE_ORDER,
    icon: ArrowLeftRight,
    example: (
      <>
        <NoteChip>?</NoteChip>
        <span>←</span>
        <NoteChip>Sol</NoteChip>
        <span>→</span>
        <NoteChip>?</NoteChip>
      </>
    ),
  },
  {
    title: "Suba ou desça semitons",
    description:
      "Encontre a nota que está um tom ou um semitom acima ou abaixo da nota sorteada.",
    href: ROUTES.TONE_AND_SEMITONE,
    icon: MoveVertical,
    example: (
      <>
        <NoteChip>Fá</NoteChip>
        <span>+ 1 tom</span>
        <span>→</span>
        <NoteChip>?</NoteChip>
      </>
    ),
  },
  {
    title: "Qual é a nota? (Piano)",
    description:
      "Veja uma nota destacada no teclado e digite o nome ou a cifra correspondente.",
    href: ROUTES.NOTE_ON_KEYBOARD,
    icon: Piano,
    example: <PianoNotePreview />,
  },
];

export function NoteExercisesScreen() {
  return <ExerciseList title="Notas" exercises={exercises} />;
}
