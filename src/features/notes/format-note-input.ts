interface InputSelection {
  start: number | null;
  end: number | null;
  direction: HTMLInputElement["selectionDirection"];
}

function formatNoteText(value: string) {
  return value
    .replace(/\s+/gu, "")
    .toLowerCase()
    .replace(/^./u, (firstCharacter) => firstCharacter.toUpperCase());
}

function restoreSelectionAfterFormatting(
  input: HTMLInputElement,
  original: string,
  selection: InputSelection,
) {
  if (selection.start === null || selection.end === null) return;

  const start = formatNoteText(original.slice(0, selection.start)).length;
  const end = formatNoteText(original.slice(0, selection.end)).length;
  input.setSelectionRange(start, end, selection.direction ?? undefined);
}

export function formatNoteInput(input: HTMLInputElement) {
  const original = input.value;
  const formatted = formatNoteText(original);
  if (formatted === original) return formatted;

  const selection = {
    start: input.selectionStart,
    end: input.selectionEnd,
    direction: input.selectionDirection,
  };

  input.value = formatted;
  restoreSelectionAfterFormatting(input, original, selection);

  return formatted;
}
