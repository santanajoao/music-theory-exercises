import type { Metadata } from "next";
import { ChordPracticeScreen } from "@/features/chords/practice/screen";

export const metadata: Metadata = {
  title: "Montar e tocar acordes | Exercício",
};

export default function BuildAndSwitchChordsPage() {
  return <ChordPracticeScreen />;
}
