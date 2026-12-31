export const SWITCH_MODE = {
  AUTOMATIC: "automatic",
  MANUAL: "manual",
} as const;

export type SwitchMode = (typeof SWITCH_MODE)[keyof typeof SWITCH_MODE];

export const TEMPO = {
  SLOW: "slow",
  MEDIUM: "medium",
  FAST: "fast",
  CUSTOM: "custom",
} as const;

export type Tempo = (typeof TEMPO)[keyof typeof TEMPO];

export const TEMPO_SECONDS = {
  [TEMPO.SLOW]: 8,
  [TEMPO.MEDIUM]: 5,
  [TEMPO.FAST]: 2,
} as const;

export const MIN_SECONDS = 1;
export const MAX_SECONDS = 60;

export interface ChordPracticeSettings {
  switchMode: SwitchMode;
  tempo: Tempo;
  customSeconds: number;
  includeAccidentals: boolean;
  includeDiminishedAndAugmented: boolean;
}

export const DEFAULT_CHORD_PRACTICE_SETTINGS: ChordPracticeSettings = {
  switchMode: SWITCH_MODE.AUTOMATIC,
  tempo: TEMPO.MEDIUM,
  customSeconds: TEMPO_SECONDS[TEMPO.MEDIUM],
  includeAccidentals: false,
  includeDiminishedAndAugmented: false,
};

export function getPracticeIntervalSeconds(settings: ChordPracticeSettings) {
  if (settings.switchMode === SWITCH_MODE.MANUAL) return null;
  if (settings.tempo === TEMPO.CUSTOM) return settings.customSeconds;

  return TEMPO_SECONDS[settings.tempo];
}
