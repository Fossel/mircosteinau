import { IsPlaceholderPipe } from '@shared/placeholder.pipe';
import { placeholder } from '@content/placeholder';

describe('IsPlaceholderPipe', () => {
  it('erkennt Platzhalter', () => {
    const pipe: IsPlaceholderPipe = new IsPlaceholderPipe();
    expect(pipe.transform('[Platzhalter: Ort]')).toBe(true);
    expect(pipe.transform(placeholder('E-Mail'))).toBe(true);
    expect(pipe.transform('Hude')).toBe(false);
  });
});
