import type { Metadata } from "next";
import { NoteOnKeyboardScreen } from "@/modules/notes/note-on-keyboard/screen";

export const metadata: Metadata = {
  title: "Qual é a nota? (Piano) | Exercício",
};

export default function NoteOnKeyboardPage() {
  return <NoteOnKeyboardScreen />;
}
