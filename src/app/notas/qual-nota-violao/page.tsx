import type { Metadata } from "next";
import { NoteOnGuitarScreen } from "@/modules/notes/note-on-guitar/screen";

export const metadata: Metadata = {
  title: "Qual é a nota? (Violão) | Exercício",
};

export default function NoteOnGuitarPage() {
  return <NoteOnGuitarScreen />;
}
