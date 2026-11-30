import { describe, expect, it } from 'vitest';
import { HOME_DESCRIPTION, HOME_TITLE } from './page-content';

describe('technical landing content', () => {
  it('keeps the minimal Mockp identification', () => {
    expect(HOME_TITLE).toBe('Mockp');
    expect(HOME_DESCRIPTION).toBe('Fundação técnica do aplicativo web.');
  });
});
