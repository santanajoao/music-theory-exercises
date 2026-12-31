import type { Metadata } from "next";
import { ChordPracticeScreen } from "@/modules/chords/build-and-play/practice/screen";

export const metadata: Metadata = {
  title: "Montar e tocar acordes | Exercício",
};

export default function BuildAndSwitchChordsPage() {
  return <ChordPracticeScreen />;
}
