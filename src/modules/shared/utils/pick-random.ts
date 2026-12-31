export function pickRandomIndex(length: number) {
  return Math.floor(Math.random() * length);
}

export function pickRandom<const T>(options: readonly [T, ...T[]]) {
  return options[pickRandomIndex(options.length)];
}
