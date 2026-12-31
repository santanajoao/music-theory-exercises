import type { Metadata } from "next";
import { ChordExercisesScreen } from "@/features/chords/screen";

export const metadata: Metadata = {
  title: "Acordes | Exercícios",
};

export default function ChordExercisesPage() {
  return <ChordExercisesScreen />;
}
