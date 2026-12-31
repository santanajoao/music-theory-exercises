import { ArrowLeftRight, MoveVertical, Music2, Piano } from "lucide-react";
import { ExerciseList } from "@/modules/exercises/components/exercise-list";
import { NoteChip } from "@/modules/exercises/components/note-chip";
import { PianoExercisePreview } from "@/modules/exercises/components/piano-exercise-preview";
import { GuitarExercisePreview } from "@/modules/notes/components/guitar-exercise-preview";
import { ROUTES } from "@/modules/shared/constants/routes";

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
    example: <PianoExercisePreview highlightedKeys={["E"]} />,
  },
  {
    title: "Qual é a nota? (Violão)",
    description:
      "Veja uma nota destacada no braço do violão e digite o nome ou a cifra correspondente.",
    href: ROUTES.NOTE_ON_GUITAR,
    icon: Music2,
    example: <GuitarExercisePreview />,
  },
];

export function NoteExercisesScreen() {
  return <ExerciseList title="Notas" exercises={exercises} />;
}
