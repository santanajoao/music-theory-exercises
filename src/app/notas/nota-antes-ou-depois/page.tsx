import type { Metadata } from "next";
import { PreviousOrNextNoteScreen } from "@/features/notes/previous-or-next/screen";

export const metadata: Metadata = {
  title: "Nota antes ou depois | Prática de teoria musical",
};

export default function PreviousOrNextNotePage() {
  return <PreviousOrNextNoteScreen />;
}
