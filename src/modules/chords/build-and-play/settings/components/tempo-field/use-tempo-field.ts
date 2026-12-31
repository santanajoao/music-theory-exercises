import { type ChangeEvent, useState } from "react";
import { MAX_SECONDS, MIN_SECONDS } from "../../../constants/practice-settings";

function clampSeconds(seconds: number) {
  return Math.min(MAX_SECONDS, Math.max(MIN_SECONDS, seconds));
}

export function useTempoField(
  customSeconds: number,
  onCustomSecondsChange: (seconds: number) => void,
) {
  const [customSecondsInput, setCustomSecondsInput] = useState(
    String(customSeconds),
  );
  const seconds = Number(customSecondsInput);
  const canDecrease = seconds > MIN_SECONDS;
  const canIncrease = seconds < MAX_SECONDS;

  function applyCustomSeconds(value: number) {
    const boundedSeconds = clampSeconds(value);
    onCustomSecondsChange(boundedSeconds);
    setCustomSecondsInput(String(boundedSeconds));
  }

  function handleCustomSecondsChange(event: ChangeEvent<HTMLInputElement>) {
    const { value, valueAsNumber } = event.currentTarget;
    setCustomSecondsInput(value);
    const isValidSeconds =
      event.currentTarget.validity.valid && Number.isInteger(valueAsNumber);
    if (isValidSeconds) onCustomSecondsChange(valueAsNumber);
  }

  function handleCustomSecondsBlur() {
    const secondsToSave = customSecondsInput === "" ? customSeconds : seconds;
    applyCustomSeconds(Math.round(secondsToSave));
  }

  function decreaseSeconds() {
    applyCustomSeconds(Math.ceil(seconds) - 1);
  }

  function increaseSeconds() {
    applyCustomSeconds(Math.floor(seconds) + 1);
  }

  return {
    customSecondsInput,
    canDecrease,
    canIncrease,
    handleCustomSecondsChange,
    handleCustomSecondsBlur,
    decreaseSeconds,
    increaseSeconds,
  };
}
