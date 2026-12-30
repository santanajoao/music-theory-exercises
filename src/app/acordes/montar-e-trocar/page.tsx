import type { Metadata } from "next";
import { ChordPracticeScreen } from "@/features/chords/practice/screen";

export const metadata: Metadata = {
  title: "Montar e trocar acordes | Prática de teoria musical",
};

export default function BuildAndSwitchChordsPage() {
  return <ChordPracticeScreen />;
}
