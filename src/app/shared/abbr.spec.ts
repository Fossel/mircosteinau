import { AbbrPipe, markAbbreviations } from '@shared/abbr';

describe('AbbrPipe', () => {
  const pipe: AbbrPipe = new AbbrPipe();

  it('umschließt bekannte Abkürzungen mit <abbr title>', () => {
    expect(pipe.transform('SEO und Performance')).toBe(
      '<abbr title="Suchmaschinenoptimierung">SEO</abbr> und Performance',
    );
  });

  it('bevorzugt längere Begriffe', () => {
    expect(pipe.transform('Angular SSR')).toBe(
      '<abbr title="Angular mit Server-Side Rendering">Angular SSR</abbr>',
    );
  });

  it('ersetzt nicht innerhalb von Wörtern', () => {
    expect(pipe.transform('KIWI und MCPs')).toBe('KIWI und MCPs');
  });

  it('escaped HTML im Text', () => {
    expect(pipe.transform('<b>SEO</b>')).toContain('&lt;b&gt;');
  });
});

describe('markAbbreviations', () => {
  it('lässt Text ohne Abkürzungen unverändert', () => {
    expect(markAbbreviations('Frontend und Barrierefreiheit')).toBe(
      'Frontend und Barrierefreiheit',
    );
  });

  it('markiert mehrere Abkürzungen in einem Text', () => {
    const html: string = markAbbreviations('KI und MCP');
    expect(html.match(/<abbr /g)?.length).toBe(2);
  });
});
