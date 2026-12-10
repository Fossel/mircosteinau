import { AbbrPipe } from '@shared/abbr';
import { MarkdownPipe } from '@shared/markdown.pipe';
import { IsPlaceholderPipe } from '@shared/placeholder.pipe';

describe('MarkdownPipe', () => {
  const pipe: MarkdownPipe = new MarkdownPipe();

  it('wandelt Überschriften, Fettdruck und Listen um', () => {
    const html: string = pipe.transform('## Titel\n\n**fett**\n\n- eins\n- zwei');
    expect(html).toContain('<h2>Titel</h2>');
    expect(html).toContain('<strong>fett</strong>');
    expect(html).toContain('<li>eins</li>');
  });

  it('schreibt Abkürzungen aus', () => {
    expect(pipe.transform('Ein MCP-Server')).toContain(
      '<abbr title="Model Context Protocol">MCP</abbr>-Server',
    );
  });
});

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

describe('IsPlaceholderPipe', () => {
  it('erkennt Platzhalter', () => {
    const pipe: IsPlaceholderPipe = new IsPlaceholderPipe();
    expect(pipe.transform('[Platzhalter: Ort]')).toBe(true);
    expect(pipe.transform('Hude')).toBe(false);
  });
});
