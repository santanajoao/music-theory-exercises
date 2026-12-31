import { Piano } from "lucide-react";
import { ExerciseList } from "@/modules/exercises/components/exercise-list";
import { NoteChip } from "@/modules/exercises/components/note-chip";
import { ROUTES } from "@/modules/shared/constants/routes";

const exercises = [
  {
    title: "Montar e tocar acordes",
    description:
      "Monte e toque acordes sorteados no seu ritmo. Pratique a formação dos acordes, a digitação e a troca entre eles.",
    href: ROUTES.BUILD_AND_SWITCH_CHORDS_SETTINGS,
    icon: Piano,
    example: (
      <>
        <NoteChip>C</NoteChip>
        <span>→</span>
        <NoteChip>Am</NoteChip>
        <span>→</span>
        <NoteChip>C°</NoteChip>
        <span>→</span>
        <NoteChip>G+</NoteChip>
      </>
    ),
  },
];

export function ChordExercisesScreen() {
  return <ExerciseList title="Acordes" exercises={exercises} />;
}
