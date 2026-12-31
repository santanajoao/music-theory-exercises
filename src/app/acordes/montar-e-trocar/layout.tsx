import type { ReactNode } from "react";
import { ChordPracticeProvider } from "@/modules/chords/build-and-play/practice-context";

interface Props {
  children: ReactNode;
}

export default function BuildAndSwitchChordsLayout({ children }: Props) {
  return <ChordPracticeProvider>{children}</ChordPracticeProvider>;
}
