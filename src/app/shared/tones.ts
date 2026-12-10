/** Farbtöne für Chips und Akzente. Jede Kombination erreicht in Hell und Dunkel ≥ 7:1. */
export type Tone = 'violet' | 'sky' | 'amber' | 'mint' | 'rose';

export const TONES: Tone[] = ['violet', 'sky', 'amber', 'mint', 'rose'];

/** Ton für das n-te Element, reihum. */
export function toneAt(index: number): Tone {
  return TONES[index % TONES.length];
}

export const CHIP_CLASSES: Record<Tone, string> = {
  violet: 'bg-violet-chip text-on-violet-chip',
  sky: 'bg-sky-chip text-on-sky-chip',
  amber: 'bg-amber-chip text-on-amber-chip',
  mint: 'bg-mint-chip text-on-mint-chip',
  rose: 'bg-rose-chip text-on-rose-chip',
};

/** Dekorative Farbe (ohne Text darauf), z. B. für Streifen und Punkte. */
export const DECO_VARS: Record<Tone, string> = {
  violet: 'var(--deco-1)',
  rose: 'var(--deco-2)',
  sky: 'var(--deco-3)',
  amber: 'var(--deco-4)',
  mint: 'var(--deco-5)',
};
