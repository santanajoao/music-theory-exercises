import { ArrowLeftRight, MoveVertical } from "lucide-react";
import { ExerciseList, NoteChip } from "@/features/exercises/exercise-list";
import { ROUTES } from "@/lib/routes";

const exercises = [
  {
    title: "Nota antes ou depois",
    description:
      "Descubra qual nota natural vem imediatamente antes ou depois de uma nota sorteada.",
    href: ROUTES.PREVIOUS_OR_NEXT_NOTE,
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
    title: "Tom e semitom",
    description:
      "Encontre a nota que está um tom ou um semitom acima ou abaixo da nota sorteada.",
    href: ROUTES.WHOLE_OR_HALF_STEP,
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
];

export function NotesScreen() {
  return <ExerciseList title="Notas › Exercícios" exercises={exercises} />;
}
