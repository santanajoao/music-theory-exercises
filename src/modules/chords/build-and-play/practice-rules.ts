import { pickRandomIndex } from "@/modules/shared/utils/pick-random";
import {
  type ChordPracticeSettings,
  SWITCH_MODE,
  TEMPO,
  TEMPO_SECONDS,
} from "./constants/practice-settings";

const NATURAL_NOTES = [
  ["C"],
  ["D"],
  ["E"],
  ["F"],
  ["G"],
  ["A"],
  ["B"],
] as const;

const NOTES_WITH_ACCIDENTALS = [
  ["C#", "Db"],
  ["D#", "Eb"],
  ["F#", "Gb"],
  ["G#", "Ab"],
  ["A#", "Bb"],
] as const;

const CHORD_SUFFIXES = {
  major: [""],
  minor: ["m"],
  diminished: ["dim", "°"],
  augmented: ["aug", "+"],
} as const;

type ChordType = keyof typeof CHORD_SUFFIXES;

const BASIC_CHORD_TYPES: readonly ChordType[] = ["major", "minor"];
const EXTRA_CHORD_TYPES: readonly ChordType[] = ["diminished", "augmented"];

export interface Chord {
  notation: string;
}

export function drawChord(
  settings: ChordPracticeSettings,
  previous: Chord | null,
): Chord {
  const fundamentalNotes = settings.includeAccidentals
    ? [...NATURAL_NOTES, ...NOTES_WITH_ACCIDENTALS]
    : NATURAL_NOTES;
  const chordTypes = settings.includeDiminishedAndAugmented
    ? [...BASIC_CHORD_TYPES, ...EXTRA_CHORD_TYPES]
    : BASIC_CHORD_TYPES;

  const availableChords = fundamentalNotes
    .flatMap((fundamentalNote) =>
      chordTypes.map((chordType) =>
        getAvailableNotations(fundamentalNote, chordType, previous?.notation),
      ),
    )
    .filter((notations) => notations.length > 0);

  const notations = availableChords[pickRandomIndex(availableChords.length)];
  const notation = notations[pickRandomIndex(notations.length)];
  return { notation };
}

function getAvailableNotations(
  fundamentalNote: readonly string[],
  chordType: ChordType,
  previousNotation: string | undefined,
) {
  const notations = fundamentalNote.flatMap((noteNotation) =>
    CHORD_SUFFIXES[chordType].map((suffix) => noteNotation + suffix),
  );

  // Avoid repeating the exact same chord notation.
  return notations.filter((notation) => notation !== previousNotation);
}

export function getPracticeIntervalSeconds(settings: ChordPracticeSettings) {
  if (settings.switchMode === SWITCH_MODE.MANUAL) return null;
  if (settings.tempo === TEMPO.CUSTOM) return settings.customSeconds;

  return TEMPO_SECONDS[settings.tempo];
}
