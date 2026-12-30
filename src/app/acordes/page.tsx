import type { Metadata } from "next";
import { ChordsScreen } from "@/features/chords/screen";

export const metadata: Metadata = {
  title: "Acordes | Prática de teoria musical",
};

export default function ChordsPage() {
  return <ChordsScreen />;
}
