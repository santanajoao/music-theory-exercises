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
  DEFAULT_IDENTIFY_TRIAD_SETTINGS,
  type IdentifyTriadSettings,
} from "./constants/triad-settings";
import { drawQuestion, type IdentifyTriadQuestion } from "./question";

interface Props {
  children: ReactNode;
}

interface IdentifyTriadContextValue {
  settings: IdentifyTriadSettings;
  setSettings: Dispatch<SetStateAction<IdentifyTriadSettings>>;
  question: IdentifyTriadQuestion | null;
  setQuestion: Dispatch<SetStateAction<IdentifyTriadQuestion | null>>;
  nextQuestion: (settingsToUse?: IdentifyTriadSettings) => void;
}

const IdentifyTriadContext = createContext<IdentifyTriadContextValue | null>(null);

export function IdentifyTriadProvider({ children }: Props) {
  const [settings, setSettings] = useState(DEFAULT_IDENTIFY_TRIAD_SETTINGS);
  const [question, setQuestion] = useState<IdentifyTriadQuestion | null>(null);

  function nextQuestion(settingsToUse = settings) {
    setQuestion(drawQuestion(settingsToUse));
  }

  return (
    <IdentifyTriadContext value={{ settings, setSettings, question, setQuestion, nextQuestion }}>
      {children}
    </IdentifyTriadContext>
  );
}

export function useIdentifyTriadContext() {
  const context = useContext(IdentifyTriadContext);
  if (!context) {
    throw new Error("IdentifyTriadProvider is required");
  }

  return context;
}
