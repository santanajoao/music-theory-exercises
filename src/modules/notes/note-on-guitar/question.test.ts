import { expect, test } from "vitest";
import { drawQuestion } from "./question";

function withRandomSequence(values: number[], fn: () => void) {
  const original = Math.random;
  let index = 0;
  Math.random = () => {
    const value = values[Math.min(index, values.length - 1)];
    index += 1;
    return value;
  };

  try {
    fn();
  } finally {
    Math.random = original;
  }
}

test("sorteia corda e casa e calcula a nota", () => {
  // stringIndex 0 (high E, semitone 4), fret 1 => F (5)
  withRandomSequence([0, 0], () => {
    const question = drawQuestion();
    expect(question.stringIndex).toBe(0);
    expect(question.fret).toBe(1);
    expect(question.semitoneIndex).toBe(5);
    expect(question.answers[0].notation).toBe("F");
  });
});

test("sorteia outra corda e casa", () => {
  // stringIndex 5 (low E, semitone 4), fret 3 => G (7)
  withRandomSequence([0.99, 0.5], () => {
    const question = drawQuestion();
    expect(question.stringIndex).toBe(5);
    expect(question.fret).toBe(3);
    expect(question.semitoneIndex).toBe(7);
    expect(question.answers[0].notation).toBe("G");
  });
});
