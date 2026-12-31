import {
  type ChordPracticeSettings,
  SWITCH_MODE,
  type SwitchMode,
  type Tempo,
} from "../constants/practice-settings";
import { useChordPracticeContext } from "../practice-context";

type ChordOption = keyof Pick<
  ChordPracticeSettings,
  "includeAccidentals" | "includeDiminishedAndAugmented"
>;

export function usePracticeSettings() {
  const { settings, setSettings } = useChordPracticeContext();
  const isAutomatic = settings.switchMode === SWITCH_MODE.AUTOMATIC;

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

  return {
    settings,
    isAutomatic,
    setSwitchMode,
    setTempo,
    setChordOption,
    setCustomSeconds,
  };
}
