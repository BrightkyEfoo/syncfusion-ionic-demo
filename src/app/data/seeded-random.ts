export type Random = () => number;

/** Générateur pseudo-aléatoire mulberry32 : renvoie des nombres dans [0, 1[. */
export function createRandom(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Prépare un tirage pondéré : plus le poids d'une valeur est grand, plus elle sort souvent. */
export function createWeightedPicker<T>(entries: readonly (readonly [T, number])[]) {
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  return (random: Random): T => {
    let remaining = random() * total;
    for (const [value, weight] of entries) {
      remaining -= weight;
      if (remaining < 0) return value;
    }
    return entries[entries.length - 1][0];
  };
}
