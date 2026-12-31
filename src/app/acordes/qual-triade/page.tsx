import type { Metadata } from "next";
import { IdentifyTriadPracticeScreen } from "@/modules/chords/identify-triad/practice/screen";

export const metadata: Metadata = {
  title: "Qual é a tríade? | Exercício",
};

export default function IdentifyTriadPage() {
  return <IdentifyTriadPracticeScreen />;
}
