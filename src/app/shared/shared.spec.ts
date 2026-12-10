import { formatGermanDate } from './date';
import { MarkdownPipe } from './markdown.pipe';
import { IsPlaceholderPipe } from './placeholder.pipe';

describe('MarkdownPipe', () => {
  const pipe: MarkdownPipe = new MarkdownPipe();

  it('wandelt Überschriften, Fettdruck und Listen um', () => {
    const html: string = pipe.transform('## Titel\n\n**fett**\n\n- eins\n- zwei');
    expect(html).toContain('<h2>Titel</h2>');
    expect(html).toContain('<strong>fett</strong>');
    expect(html).toContain('<li>eins</li>');
  });
});

describe('IsPlaceholderPipe', () => {
  it('erkennt Platzhalter', () => {
    const pipe: IsPlaceholderPipe = new IsPlaceholderPipe();
    expect(pipe.transform('[Platzhalter: Ort]')).toBe(true);
    expect(pipe.transform('Hude')).toBe(false);
  });
});

describe('formatGermanDate', () => {
  it('formatiert ISO-Daten deutsch', () => {
    expect(formatGermanDate('2026-12-10')).toBe('10. Dezember 2026');
    expect(formatGermanDate('2026-01-01')).toBe('1. Januar 2026');
  });
});
