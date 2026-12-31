import type { ReactNode } from "react";

interface NoteChipProps {
  children: ReactNode;
}

export function NoteChip({ children }: NoteChipProps) {
  return (
    <code className="rounded-md border border-border bg-card px-2 py-1 text-sm text-card-foreground">
      {children}
    </code>
  );
}
