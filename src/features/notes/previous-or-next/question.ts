export const naturalNotes = [
  { name: "Dó", symbol: "C" },
  { name: "Ré", symbol: "D" },
  { name: "Mi", symbol: "E" },
  { name: "Fá", symbol: "F" },
  { name: "Sol", symbol: "G" },
  { name: "Lá", symbol: "A" },
  { name: "Si", symbol: "B" },
];

export function drawQuestion() {
  const count = naturalNotes.length;
  const index = Math.floor(Math.random() * count);
  const direction = Math.random() < 0.5 ? "before" : "after";
  const offset = direction === "before" ? -1 : 1;
  const reference = naturalNotes[index];
  const answer = naturalNotes[(index + offset + count) % count];

  return {
    direction,
    reference: Math.random() < 0.5 ? reference.name : reference.symbol,
    answer,
  };
}

export type Question = ReturnType<typeof drawQuestion>;
