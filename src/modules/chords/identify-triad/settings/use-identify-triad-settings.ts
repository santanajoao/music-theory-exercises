import type { IdentifyTriadSettings } from "../constants/triad-settings";
import { useIdentifyTriadContext } from "../practice-context";

type TriadOption = keyof IdentifyTriadSettings;

export function useIdentifyTriadSettings() {
  const { settings, setSettings } = useIdentifyTriadContext();

  function setTriadOption(option: TriadOption, checked: boolean) {
    setSettings((current) => ({ ...current, [option]: checked }));
  }

  return { settings, setTriadOption };
}
