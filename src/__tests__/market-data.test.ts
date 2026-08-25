/**
 * Market research ingestion harness — [Ref: biz_logic §6 ecosystem, Phase 3-C].
 * CSV parsing + row-schema guards for VW / GG surveys and competitor prices.
 */
import { describe, it, expect } from 'vitest';
import {
  parseVwCsv,
  parseGgCsv,
  parseCompetitorCsv,
  splitCsvLine,
} from '../lib/market-data';

describe('splitCsvLine (RFC-4180 subset)', () => {
  it('handles quoted commas and doubled quotes', () => {
    expect(splitCsvLine('"a,b",c,"he said ""hi"""')).toEqual(['a,b', 'c', 'he said "hi"']);
  });
});

describe('[Phase 3-C] Van Westendorp CSV', () => {
  const good = [
    'respondent_id,too_cheap,bargain,expensive,too_expensive',
    'r1,10,20,30,40',
    'r2,"1,000","2,000","3,000","4,500"',
  ].join('\n');

  it('parses valid rows including quoted thousands', () => {
    const { rows, errors } = parseVwCsv(good);
    expect(errors).toHaveLength(0);
    expect(rows).toHaveLength(2);
    expect(rows[1].bargain).toBe(2000);
  });

  it('rejects non-increasing thresholds with a line number', () => {
    const { rows, errors } = parseVwCsv(
      `respondent_id,too_cheap,bargain,expensive,too_expensive\nbad,30,20,10,5`,
    );
    expect(rows).toHaveLength(0);
    expect(errors[0].line).toBe(2);
    expect(errors[0].message).toMatch(/strictly increasing/);
  });

  it('reports missing columns', () => {
    const { errors } = parseVwCsv('respondent_id,too_cheap\nr1,10');
    expect(errors[0].message).toMatch(/missing columns/);
  });
});

describe('[Phase 3-C] Gabor-Granger CSV', () => {
  it('accepts boolean-like would_buy values', () => {
    const csv = ['respondent_id,price_point,would_buy', 'r1,50,yes', 'r2,60,0'].join('\n');
    const { rows, errors } = parseGgCsv(csv);
    expect(errors).toHaveLength(0);
    expect(rows[0]).toEqual({ respondentId: 'r1', pricePoint: 50, wouldBuy: true });
    expect(rows[1]?.wouldBuy).toBe(false);
  });

  it('rejects non-boolean would_buy', () => {
    const csv = 'respondent_id,price_point,would_buy\nr1,50,maybe';
    const { errors } = parseGgCsv(csv);
    expect(errors[0].message).toMatch(/boolean-like/);
  });
});

describe('[Phase 3-C] Competitor price CSV', () => {
  it('applies defaults for region/currency/observed_at', () => {
    const csv = 'product_name,channel_name,price\nRival X,Dept Store,199.99'.replace(',', ',');
    const { rows, errors } = parseCompetitorCsv(csv);
    expect(errors).toHaveLength(0);
    expect(rows[0]).toMatchObject({
      productName: 'Rival X',
      channelName: 'Dept Store',
      region: 'KR',
      currency: 'USD',
      price: 199.99,
    });
    expect(rows[0].observedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('requires positive price and ISO date when provided', () => {
    const csv = 'product_name,channel_name,price,observed_at\nX,D2C,-5,2026-13-01';
    const { rows, errors } = parseCompetitorCsv(csv);
    expect(rows).toHaveLength(0);
    expect(errors.length).toBeGreaterThanOrEqual(1);
  });

  it('uppercases currency codes', () => {
    const csv = 'product_name,channel_name,price,currency\nX,D2C,10,usd';
    const { rows } = parseCompetitorCsv(csv);
    expect(rows[0].currency).toBe('USD');
  });
});
