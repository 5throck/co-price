/**
 * CO_PRICE_LLM_* env contract drills — flat single-provider config parsing (ADR-0003).
 * Verifies the env surface collapses to one provider quadruple while the
 * internal PriceAiEnv contract (failover-ready) stays intact.
 */
import { describe, it, expect } from 'vitest';
import { parseCoPriceLlmEnv } from '../../lib/ai/types';

describe('[ADR-0003] CO_PRICE_LLM_* env parsing', () => {
  it('parses the flat provider quadruple into the contract shape', () => {
    const env = parseCoPriceLlmEnv({
      CO_PRICE_LLM_PROVIDER: 'deepseek',
      CO_PRICE_LLM_API_KEY: 'sk-test',
      CO_PRICE_LLM_BASE_URL: 'https://relay.example.com/v1',
      CO_PRICE_LLM_MODEL: 'deepseek-reasoner',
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
    const env = parseCoPriceLlmEnv({
      CO_PRICE_LLM_PROVIDER: 'zai',
      CO_PRICE_LLM_API_KEY: 'sk-test',
      CO_PRICE_LLM_BASE_URL: '',
      CO_PRICE_LLM_MODEL: '',
    });
    expect(env.credentials.zai).toEqual({ apiKey: 'sk-test' });
  });

  it('accepts a config with only the provider set', () => {
    const env = parseCoPriceLlmEnv({ CO_PRICE_LLM_PROVIDER: 'claude' });
    expect(env.provider).toBe('claude');
    expect(env.fallbacks).toEqual([]);
    expect(env.credentials.claude).toEqual({});
  });

  it('throws when the provider is missing or unknown', () => {
    expect(() => parseCoPriceLlmEnv({})).toThrow();
    expect(() => parseCoPriceLlmEnv({ CO_PRICE_LLM_PROVIDER: 'openai' })).toThrow();
    expect(() => parseCoPriceLlmEnv({ CO_PRICE_LLM_PROVIDER: '' })).toThrow();
  });

  it('throws when an optional base URL is not a URL', () => {
    expect(() =>
      parseCoPriceLlmEnv({
        CO_PRICE_LLM_PROVIDER: 'deepseek',
        CO_PRICE_LLM_API_KEY: 'sk-test',
        CO_PRICE_LLM_BASE_URL: 'not-a-url',
      }),
    ).toThrow();
  });
});
