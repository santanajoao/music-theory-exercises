import type { Metadata } from "next";
import { NaturalNoteOrderScreen } from "@/features/notes/natural-note-order/screen";

export const metadata: Metadata = {
  title: "Nota antes ou depois | Prática de teoria musical",
};

export default function NaturalNoteOrderPage() {
  return <NaturalNoteOrderScreen />;
}
