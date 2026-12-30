import type { Metadata } from "next";
import { ChordPracticeSettingsScreen } from "@/features/chords/practice-settings/screen";

export const metadata: Metadata = {
  title: "Configurar prática de acordes | Prática de teoria musical",
};

export default function BuildAndSwitchChordsSettingsPage() {
  return <ChordPracticeSettingsScreen />;
}
