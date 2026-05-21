import { describe, it, expect } from 'vitest';
import en from '../../locales/en.json';
import ko from '../../locales/ko.json';
import glossary from '../../locales/glossary.json';

describe('I18N Locales Validation', () => {
  it('should have the exact same top-level keys in en.json and ko.json', () => {
    const enKeys = Object.keys(en).sort();
    const koKeys = Object.keys(ko).sort();
    
    expect(enKeys).toEqual(koKeys);
  });

  it('should verify that glossary.json parses as a valid object', () => {
    expect(typeof glossary).toBe('object');
    expect(glossary).not.toBeNull();
    expect(Array.isArray(glossary)).toBe(false);
  });
});
