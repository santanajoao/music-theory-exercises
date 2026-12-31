import type { Metadata } from "next";
import { ChordPracticeSettingsScreen } from "@/modules/chords/build-and-play/settings/screen";

export const metadata: Metadata = {
  title: "Configurar | Montar e tocar acordes",
};

export default function BuildAndSwitchChordsSettingsPage() {
  return <ChordPracticeSettingsScreen />;
}
