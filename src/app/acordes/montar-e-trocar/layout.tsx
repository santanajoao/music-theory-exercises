import type { ReactNode } from "react";
import { ChordPracticeSettingsProvider } from "@/features/chords/practice-settings-provider";

interface Props {
  children: ReactNode;
}

export default function BuildAndSwitchChordsLayout({ children }: Props) {
  return <ChordPracticeSettingsProvider>{children}</ChordPracticeSettingsProvider>;
}
