import { MarkdownPipe } from '@shared/markdown.pipe';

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
