import { pickRandom, pickRandomIndex } from "@/modules/shared/utils/pick-random";
import { CHROMATIC_NOTES } from "@/modules/notes/utils/chromatic-notes";
import type { IdentifyTriadSettings } from "./constants/triad-settings";

export const TRIAD_QUALITY = {
  MAJOR: "major",
  MINOR: "minor",
  DIMINISHED: "diminished",
  AUGMENTED: "augmented",
  SUS2: "sus2",
  SUS4: "sus4",
} as const;

type TriadQuality = (typeof TRIAD_QUALITY)[keyof typeof TRIAD_QUALITY];

const BASIC_QUALITIES: readonly TriadQuality[] = [
  TRIAD_QUALITY.MAJOR,
  TRIAD_QUALITY.MINOR,
];

const DIMINISHED_AND_AUGMENTED: readonly TriadQuality[] = [
  TRIAD_QUALITY.DIMINISHED,
  TRIAD_QUALITY.AUGMENTED,
];

const SUSPENDED_QUALITIES: readonly TriadQuality[] = [
  TRIAD_QUALITY.SUS2,
  TRIAD_QUALITY.SUS4,
];

interface TriadIntervals {
  third: number;
  fifth: number;
  suffixes: readonly string[];
}

const TRIAD_BY_QUALITY: Record<TriadQuality, TriadIntervals> = {
  [TRIAD_QUALITY.MAJOR]: { third: 4, fifth: 7, suffixes: [""] },
  [TRIAD_QUALITY.MINOR]: { third: 3, fifth: 7, suffixes: ["m"] },
  [TRIAD_QUALITY.DIMINISHED]: { third: 3, fifth: 6, suffixes: ["°", "dim"] },
  [TRIAD_QUALITY.AUGMENTED]: { third: 4, fifth: 8, suffixes: ["+", "aug", "(#5)"] },
  [TRIAD_QUALITY.SUS2]: { third: 2, fifth: 7, suffixes: ["sus2"] },
  [TRIAD_QUALITY.SUS4]: { third: 5, fifth: 7, suffixes: ["sus4", "sus"] },
};

interface RootOption {
  semitoneIndex: number;
  notations: readonly string[];
}

const NATURAL_ROOTS: readonly RootOption[] = [
  { semitoneIndex: 0, notations: ["C"] },
  { semitoneIndex: 2, notations: ["D"] },
  { semitoneIndex: 4, notations: ["E"] },
  { semitoneIndex: 5, notations: ["F"] },
  { semitoneIndex: 7, notations: ["G"] },
  { semitoneIndex: 9, notations: ["A"] },
  { semitoneIndex: 11, notations: ["B"] },
];

const ACCIDENTAL_ROOTS: readonly RootOption[] = [
  { semitoneIndex: 1, notations: ["C#", "Db"] },
  { semitoneIndex: 3, notations: ["D#", "Eb"] },
  { semitoneIndex: 6, notations: ["F#", "Gb"] },
  { semitoneIndex: 8, notations: ["G#", "Ab"] },
  { semitoneIndex: 10, notations: ["A#", "Bb"] },
];

export interface IdentifyTriadQuestion {
  rootSemitoneIndex: number;
  quality: TriadQuality;
  highlightedKeys: string[];
  answers: readonly string[];
  expected: string;
}

function getSemitoneIndex(rootIndex: number, interval: number) {
  return (rootIndex + interval) % CHROMATIC_NOTES.length;
}

function getKeyNotation(semitoneIndex: number) {
  const [primary, alternate] = CHROMATIC_NOTES[semitoneIndex];
  if (alternate && primary.notation.endsWith("#")) return primary.notation;
  return primary.notation;
}

function getKeyId(semitoneIndex: number, rootSemitoneIndex: number) {
  const notation = getKeyNotation(semitoneIndex);
  const octave = semitoneIndex < rootSemitoneIndex ? 2 : 1;
  return `${notation}${octave}`;
}

function buildAnswers(root: RootOption, quality: TriadQuality) {
  const { suffixes } = TRIAD_BY_QUALITY[quality];
  return root.notations.flatMap((notation) =>
    suffixes.map((suffix) => `${notation}${suffix}`),
  );
}

export function drawQuestion(settings: IdentifyTriadSettings): IdentifyTriadQuestion {
  const qualities: TriadQuality[] = [
    ...BASIC_QUALITIES,
    ...(settings.includeDiminishedAndAugmented ? DIMINISHED_AND_AUGMENTED : []),
    ...(settings.includeSuspended ? SUSPENDED_QUALITIES : []),
  ];
  const roots: RootOption[] = settings.includeAccidentals
    ? [...NATURAL_ROOTS, ...ACCIDENTAL_ROOTS]
    : [...NATURAL_ROOTS];

  const quality = qualities[pickRandomIndex(qualities.length)] as TriadQuality;
  const root = roots[pickRandomIndex(roots.length)] as RootOption;
  const { third, fifth } = TRIAD_BY_QUALITY[quality];
  const thirdIndex = getSemitoneIndex(root.semitoneIndex, third);
  const fifthIndex = getSemitoneIndex(root.semitoneIndex, fifth);
  const answers = buildAnswers(root, quality);

  return {
    rootSemitoneIndex: root.semitoneIndex,
    quality,
    highlightedKeys: [
      getKeyId(root.semitoneIndex, root.semitoneIndex),
      getKeyId(thirdIndex, root.semitoneIndex),
      getKeyId(fifthIndex, root.semitoneIndex),
    ],
    answers,
    expected: answers[0] ?? "",
  };
}

export function normalizeChordAnswer(value: string) {
  return value
    .trim()
    .replace(/\s+/gu, "")
    .replace(/♯/gu, "#")
    .replace(/♭/gu, "b")
    .replace(/º/gu, "°")
    .replace(/\(\s*#\s*5\s*\)/giu, "(#5)")
    .toLowerCase()
    .replace(/^([a-g])([#b]?)(.*)$/u, (_, note: string, accidental: string, suffix: string) => {
      return `${note.toUpperCase()}${accidental}${suffix}`;
    });
}

export function isChordAnswerCorrect(answer: string, acceptedAnswers: readonly string[]) {
  const normalized = normalizeChordAnswer(answer);
  return acceptedAnswers.some((candidate) => normalizeChordAnswer(candidate) === normalized);
}
