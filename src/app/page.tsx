import type { Metadata } from "next";
import { ExerciseThemesScreen } from "@/features/exercise-themes/screen";

export const metadata: Metadata = {
  title: "Temas | Teoria musical",
  description: "Escolha um tema para praticar teoria musical.",
};

export default function HomePage() {
  return <ExerciseThemesScreen />;
}
