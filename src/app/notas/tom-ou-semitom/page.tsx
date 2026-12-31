import type { Metadata } from "next";
import { ToneAndSemitoneScreen } from "@/features/notes/tone-and-semitone/screen";

export const metadata: Metadata = {
  title: "Suba ou desça semitons | Exercício",
};

export default function ToneAndSemitonePage() {
  return <ToneAndSemitoneScreen />;
}
