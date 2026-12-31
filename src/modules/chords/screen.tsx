import { ListMusic, Piano } from "lucide-react";
import { ExerciseList } from "@/modules/exercises/components/exercise-list";
import { NoteChip } from "@/modules/exercises/components/note-chip";
import { PianoExercisePreview } from "@/modules/exercises/components/piano-exercise-preview";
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
  {
    title: "Qual é a tríade?",
    description:
      "Veja três notas destacadas no teclado e digite a cifra da tríade formada.",
    href: ROUTES.IDENTIFY_TRIAD_SETTINGS,
    icon: ListMusic,
    example: <PianoExercisePreview range="C1-G2" highlightedKeys={["C1", "E1", "G1"]} />,
  },
];

export function ChordExercisesScreen() {
  return <ExerciseList title="Acordes" exercises={exercises} />;
}
