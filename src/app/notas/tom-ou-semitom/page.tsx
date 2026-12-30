import type { Metadata } from "next";
import { ToneAndSemitoneScreen } from "@/features/notes/tone-and-semitone/screen";

export const metadata: Metadata = {
  title: "Tom e semitom | Prática de teoria musical",
};

export default function ToneAndSemitonePage() {
  return <ToneAndSemitoneScreen />;
}
