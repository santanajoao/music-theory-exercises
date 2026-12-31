"use client";

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useState,
} from "react";
import {
  type ChordPracticeSettings,
  DEFAULT_CHORD_PRACTICE_SETTINGS,
} from "./constants/practice-settings";
import { type Chord, getPracticeIntervalSeconds } from "./practice-rules";

interface Props {
  children: ReactNode;
}

interface PracticeContext {
  settings: ChordPracticeSettings;
  setSettings: Dispatch<SetStateAction<ChordPracticeSettings>>;
  intervalSeconds: number | null;
  currentChord: Chord | null;
  setCurrentChord: Dispatch<SetStateAction<Chord | null>>;
}

const ChordPracticeContext = createContext<PracticeContext | null>(
  null,
);

export function ChordPracticeProvider({ children }: Props) {
  const [settings, setSettings] = useState(DEFAULT_CHORD_PRACTICE_SETTINGS);
  const [currentChord, setCurrentChord] = useState<Chord | null>(null);
  const intervalSeconds = getPracticeIntervalSeconds(settings);

  return (
    <ChordPracticeContext
      value={{ settings, setSettings, intervalSeconds, currentChord, setCurrentChord }}
    >
      {children}
    </ChordPracticeContext>
  );
}

export function useChordPracticeContext() {
  const context = useContext(ChordPracticeContext);
  if (!context) {
    throw new Error("ChordPracticeProvider is required");
  }

  return context;
}
