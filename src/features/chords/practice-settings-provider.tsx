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
  SWITCH_MODE,
  TEMPO,
  TEMPO_SECONDS,
} from "./practice-settings";

interface Props {
  children: ReactNode;
}

interface SettingsContext {
  settings: ChordPracticeSettings;
  setSettings: Dispatch<SetStateAction<ChordPracticeSettings>>;
  intervalSeconds: number | null;
}

const ChordPracticeSettingsContext = createContext<SettingsContext | null>(
  null,
);

export function ChordPracticeSettingsProvider({ children }: Props) {
  const [settings, setSettings] = useState(DEFAULT_CHORD_PRACTICE_SETTINGS);
  const { switchMode, tempo, customSeconds } = settings;
  const seconds = tempo === TEMPO.CUSTOM ? customSeconds : TEMPO_SECONDS[tempo];
  const intervalSeconds = switchMode === SWITCH_MODE.AUTOMATIC ? seconds : null;

  return (
    <ChordPracticeSettingsContext value={{ settings, setSettings, intervalSeconds }}>
      {children}
    </ChordPracticeSettingsContext>
  );
}

export function useChordPracticeSettings() {
  const context = useContext(ChordPracticeSettingsContext);
  if (!context) {
    throw new Error("ChordPracticeSettingsProvider is required");
  }

  return context;
}
