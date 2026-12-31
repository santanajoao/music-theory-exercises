import type { Metadata } from "next";
import { NoteExercisesScreen } from "@/features/notes/screen";

export const metadata: Metadata = {
  title: "Notas | Prática de teoria musical",
};

export default function NoteExercisesPage() {
  return <NoteExercisesScreen />;
}
