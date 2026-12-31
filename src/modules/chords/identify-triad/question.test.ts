import { expect, test } from "vitest";
import {
  drawQuestion,
  isChordAnswerCorrect,
  normalizeChordAnswer,
  TRIAD_QUALITY,
} from "./question";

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

const naturalOnly = {
  includeAccidentals: false,
  includeDiminishedAndAugmented: false,
  includeSuspended: false,
};

test("monta tríade maior de C", () => {
  withRandomSequence([0, 0], () => {
    const question = drawQuestion(naturalOnly);
    expect(question.quality).toBe(TRIAD_QUALITY.MAJOR);
    expect(question.highlightedKeys).toEqual(["C1", "E1", "G1"]);
    expect(question.answers).toEqual(["C"]);
    expect(question.expected).toBe("C");
  });
});

test("monta tríade menor de C", () => {
  withRandomSequence([0.9, 0], () => {
    const question = drawQuestion(naturalOnly);
    expect(question.quality).toBe(TRIAD_QUALITY.MINOR);
    expect(question.highlightedKeys).toEqual(["C1", "D#1", "G1"]);
    expect(question.answers).toEqual(["Cm"]);
  });
});

test("monta tríade diminuta de C quando habilitada", () => {
  withRandomSequence([0.6, 0], () => {
    const question = drawQuestion({
      ...naturalOnly,
      includeDiminishedAndAugmented: true,
    });
    expect(question.quality).toBe(TRIAD_QUALITY.DIMINISHED);
    expect(question.highlightedKeys).toEqual(["C1", "D#1", "F#1"]);
    expect(question.answers).toEqual(["C°", "Cdim"]);
  });
});

test("monta tríade aumentada de C quando habilitada", () => {
  withRandomSequence([0.8, 0], () => {
    const question = drawQuestion({
      ...naturalOnly,
      includeDiminishedAndAugmented: true,
    });
    expect(question.quality).toBe(TRIAD_QUALITY.AUGMENTED);
    expect(question.highlightedKeys).toEqual(["C1", "E1", "G#1"]);
    expect(question.answers).toEqual(["C+", "Caug", "C(#5)"]);
  });
});

test("monta sus2 e sus4 quando suspensos habilitados", () => {
  withRandomSequence([0.6, 0], () => {
    const question = drawQuestion({ ...naturalOnly, includeSuspended: true });
    expect(question.quality).toBe(TRIAD_QUALITY.SUS2);
    expect(question.highlightedKeys).toEqual(["C1", "D1", "G1"]);
    expect(question.answers).toEqual(["Csus2"]);
  });

  withRandomSequence([0.9, 0], () => {
    const question = drawQuestion({ ...naturalOnly, includeSuspended: true });
    expect(question.quality).toBe(TRIAD_QUALITY.SUS4);
    expect(question.highlightedKeys).toEqual(["C1", "F1", "G1"]);
    expect(question.answers).toEqual(["Csus4", "Csus"]);
  });
});

test("inclui fundamentais com acidentes quando habilitado", () => {
  // roots [C,D,E,F,G,A,B,C#,D#,F#,G#,A#] => last index 11 with 0.99; quality major
  withRandomSequence([0, 0.99], () => {
    const question = drawQuestion({
      ...naturalOnly,
      includeAccidentals: true,
    });
    expect(question.highlightedKeys).toEqual(["A#1", "D2", "F2"]);
    expect(question.answers).toEqual(["A#", "Bb"]);
  });
});

test("normaliza e aceita cifras equivalentes", () => {
  expect(normalizeChordAnswer("  cm ")).toBe("Cm");
  expect(normalizeChordAnswer("dbm")).toBe("Dbm");
  expect(normalizeChordAnswer("F#°")).toBe("F#°");
  expect(normalizeChordAnswer("caug")).toBe("Caug");
  expect(isChordAnswerCorrect("bb", ["A#", "Bb"])).toBe(true);
  expect(isChordAnswerCorrect("Cdim", ["C°", "Cdim"])).toBe(true);
  expect(isChordAnswerCorrect("csus", ["Csus4", "Csus"])).toBe(true);
  expect(isChordAnswerCorrect("C(#5)", ["C+", "Caug", "C(#5)"])).toBe(true);
  expect(isChordAnswerCorrect("Dm", ["D"])).toBe(false);
});
