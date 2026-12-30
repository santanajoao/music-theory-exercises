"use client";

import { useChordPracticeSettings } from "../practice-settings-provider";

export function ChordPracticeScreen() {
  const { settings } = useChordPracticeSettings();

  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <pre className="overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm">
        <code>{JSON.stringify(settings, null, 2)}</code>
      </pre>
    </main>
  );
}
