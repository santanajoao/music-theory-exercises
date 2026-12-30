import type { Metadata } from "next";
import { NotesScreen } from "@/features/notes/screen";

export const metadata: Metadata = {
  title: "Notas | Prática de teoria musical",
};

export default function NotesPage() {
  return <NotesScreen />;
}
