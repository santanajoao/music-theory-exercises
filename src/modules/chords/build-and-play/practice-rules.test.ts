import { afterEach, expect, test, vi } from "vitest";
import { DEFAULT_CHORD_PRACTICE_SETTINGS } from "./constants/practice-settings";
import { drawChord } from "./practice-rules";

afterEach(() => {
  vi.restoreAllMocks();
});

test.each([
  {
    mode: "padrão",
    accidentals: false,
    extraTypes: false,
    draw: 0,
    spelling: 0,
    expected: "C",
  },
  {
    mode: "padrão",
    accidentals: false,
    extraTypes: false,
    draw: 0.99,
    spelling: 0.99,
    expected: "Bm",
  },
  {
    mode: "só com acidentes",
    accidentals: true,
    extraTypes: false,
    draw: 0.99,
    spelling: 0,
    expected: "A#m",
  },
  {
    mode: "só com acidentes",
    accidentals: true,
    extraTypes: false,
    draw: 0.99,
    spelling: 0.99,
    expected: "Bbm",
  },
  {
    mode: "só com diminutos e aumentados",
    accidentals: false,
    extraTypes: true,
    draw: 0.1,
    spelling: 0,
    expected: "Cdim",
  },
  {
    mode: "só com diminutos e aumentados",
    accidentals: false,
    extraTypes: true,
    draw: 0.99,
    spelling: 0.99,
    expected: "B+",
  },
  {
    mode: "com as duas opções ativadas",
    accidentals: true,
    extraTypes: true,
    draw: 0.99,
    spelling: 0,
    expected: "A#aug",
  },
  {
    mode: "com as duas opções ativadas",
    accidentals: true,
    extraTypes: true,
    draw: 0.99,
    spelling: 0.99,
    expected: "Bb+",
  },
])("sorteia $expected no modo $mode", ({
  accidentals,
  extraTypes,
  draw,
  spelling,
  expected,
}) => {
  vi.spyOn(Math, "random")
    .mockReturnValueOnce(draw)
    .mockReturnValueOnce(spelling);

  const chord = drawChord(
    {
      ...DEFAULT_CHORD_PRACTICE_SETTINGS,
      includeAccidentals: accidentals,
      includeDiminishedAndAugmented: extraTypes,
    },
    null,
  );

  expect(chord.notation).toBe(expected);
});

test.each([
  { previous: "C", draw: 0, expected: "Cm" },
  { previous: "Cdim", draw: 0.05, expected: "C°" },
  { previous: "C°", draw: 0.05, expected: "Cdim" },
  { previous: "Caug", draw: 0.07, expected: "C+" },
  { previous: "C+", draw: 0.07, expected: "Caug" },
  { previous: "A#aug", draw: 0.99, expected: "A#+" },
  { previous: "A#m", draw: 0.95, expected: "Bbm" },
  { previous: "Bbm", draw: 0.95, expected: "A#m" },
])("permite $expected após $previous sem repetir a cifra exata", ({
  previous,
  draw,
  expected,
}) => {
  vi.spyOn(Math, "random").mockReturnValueOnce(draw).mockReturnValueOnce(0);
  const chord = drawChord(
    {
      ...DEFAULT_CHORD_PRACTICE_SETTINGS,
      includeAccidentals: true,
      includeDiminishedAndAugmented: true,
    },
    { notation: previous },
  );

  expect(chord.notation).toBe(expected);
});
