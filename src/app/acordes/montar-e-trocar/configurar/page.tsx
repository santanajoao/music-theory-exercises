import type { Metadata } from "next";
import { ChordPracticeSettingsScreen } from "@/features/chords/practice-settings/screen";

export const metadata: Metadata = {
  title: "Configurar | Montar e tocar acordes",
};

export default function BuildAndSwitchChordsSettingsPage() {
  return <ChordPracticeSettingsScreen />;
}
