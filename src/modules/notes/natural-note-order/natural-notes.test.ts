import { expect, test } from "vitest";
import { normalizeNoteAnswer } from "../utils/normalize-note-answer";
import {
  DIRECTION,
  getNaturalNoteAnswer,
  getNaturalNoteNotation,
  isNonNaturalNote,
} from "./natural-notes";

test.each([
  { index: 0, reference: "Dó", before: ["Si", "B"], after: ["Ré", "D"] },
  { index: 1, reference: "Ré", before: ["Dó", "C"], after: ["Mi", "E"] },
  { index: 2, reference: "Mi", before: ["Ré", "D"], after: ["Fá", "F"] },
  { index: 3, reference: "Fá", before: ["Mi", "E"], after: ["Sol", "G"] },
  { index: 4, reference: "Sol", before: ["Fá", "F"], after: ["Lá", "A"] },
  { index: 5, reference: "Lá", before: ["Sol", "G"], after: ["Si", "B"] },
  { index: 6, reference: "Si", before: ["Lá", "A"], after: ["Dó", "C"] },
])("retorna as respostas corretas para antes e depois de $reference", ({
  index,
  before,
  after,
}) => {
  expect(getNaturalNoteAnswer(index, DIRECTION.BEFORE)).toEqual({
    name: before[0],
    notation: before[1],
  });
  expect(getNaturalNoteAnswer(index, DIRECTION.AFTER)).toEqual({
    name: after[0],
    notation: after[1],
  });
});

test.each([
  { reference: "Dó", notation: "C", answers: ["  DÓ ", "do", "c"] },
  { reference: "Ré", notation: "D", answers: ["Ré", "RE", "d"] },
  { reference: "Mi", notation: "E", answers: ["Mi", "mi", "e"] },
  { reference: "Fá", notation: "F", answers: ["Fá", "FA", "f"] },
  { reference: "Sol", notation: "G", answers: ["Sol", "sol", "g"] },
  { reference: "Lá", notation: "A", answers: ["Lá", "LA", "a"] },
  { reference: "Si", notation: "B", answers: ["Si", "si", "b"] },
])("aceita as respostas por nome ou cifra para $reference ($notation)", ({
  notation,
  answers,
}) => {
  for (const answer of answers) {
    expect(getNaturalNoteNotation(normalizeNoteAnswer(answer)), answer).toBe(
      notation,
    );
  }
});

test.each([
  { answer: "C#", nonNatural: true },
  { answer: "Dó sustenido", nonNatural: true },
  { answer: "Fá bemol", nonNatural: true },
  { answer: "C♯", nonNatural: true },
  { answer: "Cdim", nonNatural: true },
  { answer: "H", nonNatural: false },
  { answer: "xyz", nonNatural: false },
])('rejeita "$answer" como resposta do exercício', ({ answer, nonNatural }) => {
  const normalizedAnswer = normalizeNoteAnswer(answer);

  expect(getNaturalNoteNotation(normalizedAnswer)).toBeUndefined();
  expect(isNonNaturalNote(normalizedAnswer)).toBe(nonNatural);
});
