import { expect, test } from "vitest";
import { DIRECTION, getAnswerSemitoneIndex } from "./question";

test.each([
  { reference: "C", index: 0, below: [11, 10], above: [1, 2] },
  { reference: "C#/Db", index: 1, below: [0, 11], above: [2, 3] },
  { reference: "D", index: 2, below: [1, 0], above: [3, 4] },
  { reference: "D#/Eb", index: 3, below: [2, 1], above: [4, 5] },
  { reference: "E", index: 4, below: [3, 2], above: [5, 6] },
  { reference: "F", index: 5, below: [4, 3], above: [6, 7] },
  { reference: "F#/Gb", index: 6, below: [5, 4], above: [7, 8] },
  { reference: "G", index: 7, below: [6, 5], above: [8, 9] },
  { reference: "G#/Ab", index: 8, below: [7, 6], above: [9, 10] },
  { reference: "A", index: 9, below: [8, 7], above: [10, 11] },
  { reference: "A#/Bb", index: 10, below: [9, 8], above: [11, 0] },
  { reference: "B", index: 11, below: [10, 9], above: [0, 1] },
])("retorna um semitom e um tom acima e abaixo de $reference", ({
  index,
  below,
  above,
}) => {
  expect(
    getAnswerSemitoneIndex(index, DIRECTION.DOWN, 1),
    "um semitom abaixo",
  ).toBe(below[0]);
  expect(
    getAnswerSemitoneIndex(index, DIRECTION.DOWN, 2),
    "um tom abaixo",
  ).toBe(below[1]);
  expect(
    getAnswerSemitoneIndex(index, DIRECTION.UP, 1),
    "um semitom acima",
  ).toBe(above[0]);
  expect(getAnswerSemitoneIndex(index, DIRECTION.UP, 2), "um tom acima").toBe(
    above[1],
  );
});
