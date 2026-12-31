import type { ReactNode } from "react";
import { ChordPracticeProvider } from "@/features/chords/practice-provider";

interface Props {
  children: ReactNode;
}

export default function BuildAndSwitchChordsLayout({ children }: Props) {
  return <ChordPracticeProvider>{children}</ChordPracticeProvider>;
}
