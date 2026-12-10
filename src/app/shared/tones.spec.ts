import { CHIP_CLASSES, DECO_VARS, TONES, Tone, toneAt } from '@shared/tones';

describe('tones', () => {
  it('vergibt die Töne reihum', () => {
    expect(toneAt(0)).toBe('violet');
    expect(toneAt(1)).toBe('sky');
    expect(toneAt(TONES.length)).toBe('violet');
    expect(toneAt(TONES.length + 2)).toBe(TONES[2]);
  });

  it('hat für jeden Ton Chip-Klassen und eine Deko-Farbe', () => {
    for (const tone of TONES) {
      expect(CHIP_CLASSES[tone]).toMatch(/^bg-\S+-chip text-on-\S+-chip$/);
      expect(DECO_VARS[tone]).toMatch(/^var\(--deco-\d\)$/);
    }
  });

  it('nutzt jede Deko-Farbe nur einmal', () => {
    const values: string[] = TONES.map((tone: Tone) => DECO_VARS[tone]);
    expect(new Set(values).size).toBe(values.length);
  });
});
