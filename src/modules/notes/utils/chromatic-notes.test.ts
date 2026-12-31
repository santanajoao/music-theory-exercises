import { expect, test } from "vitest";
import { getSemitoneIndexForAnswer } from "./chromatic-notes";

test.each([
  { note: "C", index: 0, answers: ["C", "  DÓ ", "B#", "Si sustenido"] },
  { note: "C#/Db", index: 1, answers: ["C#", "Db", "Dó♯", "Ré bemol"] },
  { note: "D", index: 2, answers: ["D", "Ré"] },
  { note: "D#/Eb", index: 3, answers: ["D#", "Eb", "Ré sustenido", "Mi♭"] },
  { note: "E", index: 4, answers: ["E", "Mi", "Fb", "Fá bemol"] },
  { note: "F", index: 5, answers: ["F", "Fá", "E#", "Mi♯"] },
  { note: "F#/Gb", index: 6, answers: ["F#", "Gb", "Fá sustenido", "Sol♭"] },
  { note: "G", index: 7, answers: ["G", "Sol"] },
  { note: "G#/Ab", index: 8, answers: ["G#", "Ab", "Sol♯", "Lá bemol"] },
  { note: "A", index: 9, answers: ["A", "Lá"] },
  { note: "A#/Bb", index: 10, answers: ["A#", "Bb", "Lá♯", "Si bemol"] },
  { note: "B", index: 11, answers: ["B", "Si", "Cb", "Dó♭"] },
])("aceita os nomes e as cifras correspondentes a $note", ({
  index,
  answers,
}) => {
  for (const answer of answers) {
    expect(getSemitoneIndexForAnswer(answer), answer).toBe(index);
  }
});

test.each([
  "H",
  "xyz",
  "Am",
])('rejeita "%s" como resposta de nota', (answer) => {
  expect(getSemitoneIndexForAnswer(answer)).toBeUndefined();
});
