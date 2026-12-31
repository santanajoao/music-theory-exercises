import type { Metadata } from "next";
import { NaturalNoteOrderScreen } from "@/modules/notes/natural-note-order/screen";

export const metadata: Metadata = {
  title: "Ordem das notas naturais | Exercício",
};

export default function NaturalNoteOrderPage() {
  return <NaturalNoteOrderScreen />;
}
