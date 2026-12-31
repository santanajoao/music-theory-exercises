import { Piano } from "lucide-react";
import { ExerciseList, NoteChip } from "@/features/exercises/exercise-list";
import { ROUTES } from "@/lib/routes";

const exercises = [
  {
    title: "Montar e trocar acordes",
    description:
      "Monte e toque acordes sorteados e treine a troca entre cifras no seu ritmo.",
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
  return <ExerciseList title="Acordes › Exercícios" exercises={exercises} />;
}
