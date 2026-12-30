export function pickRandom<const Item>(options: readonly [Item, ...Item[]]) {
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}
