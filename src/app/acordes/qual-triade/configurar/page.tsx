import type { Metadata } from "next";
import { IdentifyTriadSettingsScreen } from "@/modules/chords/identify-triad/settings/screen";

export const metadata: Metadata = {
  title: "Configurar | Qual é a tríade?",
};

export default function IdentifyTriadSettingsPage() {
  return <IdentifyTriadSettingsScreen />;
}
