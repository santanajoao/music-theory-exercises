export const NOTE_FEEDBACK = {
  IDLE: "idle",
  INVALID: "invalid",
  INCORRECT: "incorrect",
  CORRECT: "correct",
  REVEALED: "revealed",
} as const;

export type NoteFeedback = (typeof NOTE_FEEDBACK)[keyof typeof NOTE_FEEDBACK];
