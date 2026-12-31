import { type ChangeEvent, useState } from "react";
import {
  type ChordPracticeSettings,
  MAX_SECONDS,
  MIN_SECONDS,
  SWITCH_MODE,
  type SwitchMode,
  TEMPO,
  type Tempo,
} from "../practice-settings";
import { useChordPracticeContext } from "../practice-provider";

type ChordOption = keyof Pick<
  ChordPracticeSettings,
  "includeAccidentals" | "includeDiminishedAndAugmented"
>;

function clampSeconds(seconds: number) {
  return Math.min(MAX_SECONDS, Math.max(MIN_SECONDS, seconds));
}

export function usePracticeSettings() {
  const { settings, setSettings } = useChordPracticeContext();
  const [customSecondsInput, setCustomSecondsInput] = useState(
    String(settings.customSeconds),
  );

  const isAutomatic = settings.switchMode === SWITCH_MODE.AUTOMATIC;
  const isCustom = settings.tempo === TEMPO.CUSTOM;
  const seconds = Number(customSecondsInput);
  const canDecrease = seconds > MIN_SECONDS;
  const canIncrease = seconds < MAX_SECONDS;

  function setSwitchMode(switchMode: SwitchMode) {
    setSettings((current) => ({ ...current, switchMode }));
  }

  function setTempo(tempo: Tempo) {
    setSettings((current) => ({ ...current, tempo }));
  }

  function setChordOption(option: ChordOption, checked: boolean) {
    setSettings((current) => ({ ...current, [option]: checked }));
  }

  function setCustomSeconds(customSeconds: number) {
    setSettings((current) => ({ ...current, customSeconds }));
  }

  function applyCustomSeconds(value: number) {
    const customSeconds = clampSeconds(value);
    setCustomSeconds(customSeconds);
    setCustomSecondsInput(String(customSeconds));
  }

  function handleCustomSecondsChange(event: ChangeEvent<HTMLInputElement>) {
    const { value, valueAsNumber } = event.currentTarget;
    setCustomSecondsInput(value);
    const isValidSeconds =
      event.currentTarget.validity.valid && Number.isInteger(valueAsNumber);
    if (isValidSeconds) setCustomSeconds(valueAsNumber);
  }

  function handleCustomSecondsBlur() {
    const secondsToSave = customSecondsInput === "" ? settings.customSeconds : seconds;
    applyCustomSeconds(Math.round(secondsToSave));
  }

  function decreaseSeconds() {
    applyCustomSeconds(Math.ceil(seconds) - 1);
  }

  function increaseSeconds() {
    applyCustomSeconds(Math.floor(seconds) + 1);
  }

  return {
    settings,
    setSwitchMode,
    setTempo,
    setChordOption,
    isAutomatic,
    isCustom,
    customSecondsInput,
    canDecrease,
    canIncrease,
    handleCustomSecondsChange,
    handleCustomSecondsBlur,
    decreaseSeconds,
    increaseSeconds,
  };
}
