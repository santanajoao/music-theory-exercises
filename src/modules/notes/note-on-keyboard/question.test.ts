import { expect, test, vi } from "vitest";
import { drawQuestion } from "./question";

const drawCases = [
  { randomValue: 0, semitoneIndex: 0, notation: "C" },
  { randomValue: 0.12, semitoneIndex: 1, notation: "C#" },
  { randomValue: 0.2, semitoneIndex: 2, notation: "D" },
  { randomValue: 0.29, semitoneIndex: 3, notation: "D#" },
  { randomValue: 0.37, semitoneIndex: 4, notation: "E" },
  { randomValue: 0.45, semitoneIndex: 5, notation: "F" },
  { randomValue: 0.54, semitoneIndex: 6, notation: "F#" },
  { randomValue: 0.62, semitoneIndex: 7, notation: "G" },
  { randomValue: 0.7, semitoneIndex: 8, notation: "G#" },
  { randomValue: 0.79, semitoneIndex: 9, notation: "A" },
  { randomValue: 0.87, semitoneIndex: 10, notation: "A#" },
  { randomValue: 0.99, semitoneIndex: 11, notation: "B" },
];

test.each(drawCases)("sorteia a tecla $notation no semitom $semitoneIndex", ({
  randomValue,
  semitoneIndex,
  notation,
}) => {
  const random = vi.spyOn(Math, "random").mockReturnValue(randomValue);

  try {
    const question = drawQuestion();

    expect(question.semitoneIndex).toBe(semitoneIndex);
    expect(question.answers[0].notation).toBe(notation);
  } finally {
    random.mockRestore();
  }
});
