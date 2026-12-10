import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Testet das kleine Skript in index.html, das vor dem ersten Zeichnen Hell oder Dunkel setzt:
 * gespeicherte Wahl zuerst, sonst die Systemeinstellung.
 */
const html: string = readFileSync(join(process.cwd(), 'src/index.html'), 'utf8');
const script: string = /<script>([\s\S]*?)<\/script>/.exec(html)?.[1] ?? '';

function runWith(saved: string | null, systemDark: boolean): boolean {
  document.documentElement.classList.remove('dark');
  localStorage.clear();
  if (saved) localStorage.setItem('theme', saved);
  const matchMedia = vi.fn((query: string) => ({ matches: systemDark, media: query }));
  vi.stubGlobal('matchMedia', matchMedia);
  new Function(script)();
  return document.documentElement.classList.contains('dark');
}

describe('Hell/Dunkel-Skript in index.html', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.classList.remove('dark');
    localStorage.clear();
  });

  it('ist vorhanden', () => {
    expect(script).toContain('localStorage');
  });

  it('folgt ohne gespeicherte Wahl der Systemeinstellung', () => {
    expect(runWith(null, true)).toBe(true);
    expect(runWith(null, false)).toBe(false);
  });

  it('fragt die Systemeinstellung über prefers-color-scheme ab', () => {
    runWith(null, true);
    expect(window.matchMedia).toHaveBeenCalledWith('(prefers-color-scheme: dark)');
  });

  it('bevorzugt die gespeicherte Wahl vor dem System', () => {
    expect(runWith('light', true)).toBe(false);
    expect(runWith('dark', false)).toBe(true);
  });
});
