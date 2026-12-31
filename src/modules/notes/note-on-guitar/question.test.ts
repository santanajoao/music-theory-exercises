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

test("sorteia corda solta e calcula a nota", () => {
  // stringIndex 0 (high E, semitone 4), fret 0 => E (4)
  withRandomSequence([0, 0], () => {
    const question = drawQuestion();
    expect(question.stringIndex).toBe(0);
    expect(question.fret).toBe(0);
    expect(question.semitoneIndex).toBe(4);
    expect(question.answers[0].notation).toBe("E");
  });
});

test("sorteia corda e casa e calcula a nota", () => {
  // stringIndex 5 (low E, semitone 4), fret 5 => A (9) (draw frets [0..7], index 5)
  withRandomSequence([0.99, 5 / 8], () => {
    const question = drawQuestion();
    expect(question.stringIndex).toBe(5);
    expect(question.fret).toBe(5);
    expect(question.semitoneIndex).toBe(9);
    expect(question.answers[0].notation).toBe("A");
  });
});
