import { useCallback, useEffect, useState } from "react";
import { useChordPracticeContext } from "../practice-context";
import { drawChord } from "../practice-rules";

const MILLISECONDS_PER_SECOND = 1000;
const COUNTDOWN_UPDATE_MS = 100;

function getCountdown(
  durationMilliseconds: number | null,
  remainingMilliseconds: number | null,
) {
  if (durationMilliseconds === null) return null;

  const millisecondsLeft = remainingMilliseconds ?? durationMilliseconds;
  const remainingSeconds = Math.ceil(millisecondsLeft / MILLISECONDS_PER_SECOND);
  const remainingPercent = (millisecondsLeft / durationMilliseconds) * 100;

  return { remainingSeconds, remainingPercent };
}

export function useChordPractice() {
  const { settings, intervalSeconds, currentChord, setCurrentChord } =
    useChordPracticeContext();
  const [remainingMilliseconds, setRemainingMilliseconds] = useState<number | null>(null);

  const durationMilliseconds =
    intervalSeconds === null ? null : intervalSeconds * MILLISECONDS_PER_SECOND;
  const countdown = getCountdown(durationMilliseconds, remainingMilliseconds);

  const nextChord = useCallback(() => {
    setCurrentChord(drawChord(settings, currentChord));
    setRemainingMilliseconds(null);
  }, [currentChord, setCurrentChord, settings]);

  useEffect(() => {
    if (!currentChord) nextChord();
  }, [currentChord, nextChord]);

  useEffect(() => {
    if (!currentChord || durationMilliseconds === null) return;

    const deadline = performance.now() + durationMilliseconds;
    const countdownUpdates = window.setInterval(() => {
      setRemainingMilliseconds(Math.max(0, deadline - performance.now()));
    }, COUNTDOWN_UPDATE_MS);
    const automaticAdvance = window.setTimeout(nextChord, durationMilliseconds);

    return () => {
      window.clearInterval(countdownUpdates);
      window.clearTimeout(automaticAdvance);
    };
  }, [currentChord, durationMilliseconds, nextChord]);

  return { currentChord, intervalSeconds, countdown, nextChord };
}
