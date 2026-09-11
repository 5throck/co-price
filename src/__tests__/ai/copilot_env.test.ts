/**
 * PRICE_AI_* env contract drills — flat single-provider config parsing (ADR-0003).
 * Verifies the env surface collapses to one provider quadruple while the
 * internal PriceAiEnv contract (failover-ready) stays intact.
 */
import { describe, it, expect } from 'vitest';
import { parsePriceAiEnv } from '../../lib/ai/types';

describe('[ADR-0003] PRICE_AI_* env parsing', () => {
  it('parses the flat provider quadruple into the contract shape', () => {
    const env = parsePriceAiEnv({
      PRICE_AI_PROVIDER: 'deepseek',
      PRICE_AI_API_KEY: 'sk-test',
      PRICE_AI_BASE_URL: 'https://relay.example.com/v1',
      PRICE_AI_MODEL: 'deepseek-reasoner',
    });
    expect(env.provider).toBe('deepseek');
    expect(env.fallbacks).toEqual([]);
    expect(env.credentials.deepseek).toEqual({
      apiKey: 'sk-test',
      baseUrl: 'https://relay.example.com/v1',
      model: 'deepseek-reasoner',
    });
    expect(env.credentials.claude).toEqual({});
  });

  it('treats empty optional values as unset so registry defaults apply', () => {
    const env = parsePriceAiEnv({
      PRICE_AI_PROVIDER: 'zai',
      PRICE_AI_API_KEY: 'sk-test',
      PRICE_AI_BASE_URL: '',
      PRICE_AI_MODEL: '',
    });
    expect(env.credentials.zai).toEqual({ apiKey: 'sk-test' });
  });

  it('accepts a config with only the provider set', () => {
    const env = parsePriceAiEnv({ PRICE_AI_PROVIDER: 'claude' });
    expect(env.provider).toBe('claude');
    expect(env.fallbacks).toEqual([]);
    expect(env.credentials.claude).toEqual({});
  });

  it('throws when the provider is missing or unknown', () => {
    expect(() => parsePriceAiEnv({})).toThrow();
    expect(() => parsePriceAiEnv({ PRICE_AI_PROVIDER: 'openai' })).toThrow();
    expect(() => parsePriceAiEnv({ PRICE_AI_PROVIDER: '' })).toThrow();
  });

  it('throws when an optional base URL is not a URL', () => {
    expect(() =>
      parsePriceAiEnv({
        PRICE_AI_PROVIDER: 'deepseek',
        PRICE_AI_API_KEY: 'sk-test',
        PRICE_AI_BASE_URL: 'not-a-url',
      }),
    ).toThrow();
  });
});
