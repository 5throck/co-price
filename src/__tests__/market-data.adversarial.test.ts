/**
 * Adversarial ingestion suite — hostile CSV payloads must degrade into
 * structured row errors, never throw or silently poison persisted data.
 * Companion to market-data.test.ts (happy paths live there).
 */
import { describe, it, expect } from 'vitest';
import { parseVwCsv, parseGgCsv, parseCompetitorCsv } from '../lib/market-data';

describe('[adversarial] CSV ingestion', () => {
  it('tolerates a UTF-8 BOM before the header', () => {
    const csv = '﻿respondent_id,too_cheap,bargain,expensive,too_expensive\nr1,10,20,30,40';
    const { rows, errors } = parseVwCsv(csv);
    expect(errors).toHaveLength(0);
    expect(rows).toHaveLength(1);
  });

  it('rejects NUL/control bytes inside text cells', () => {
    const csv = 'respondent_id,too_cheap,bargain,expensive,too_expensive\nr\x00\x01,10,20,30,40';
    const { rows, errors } = parseVwCsv(csv);
    expect(rows).toHaveLength(0);
    expect(errors[0].message).toMatch(/control characters/);
  });

  it('never throws on a 5,000-column junk row', () => {
    const wide = ['respondent_id', ...Array.from({ length: 5_000 }, (_, i) => `c${i}`)].join(',');
    const row = ['r1', ...Array.from({ length: 5_000 }, () => '1')].join(',');
    const csv = `${wide}\n${row}`;
    // Extra columns are ignored by index-based extraction — accepted, no crash.
    const { errors } = parseVwCsv(csv);
    expect(errors.filter((e) => e.line === 2).length).toBe(0);
  });

  it('reports quoted newline payloads as malformed rows instead of crashing', () => {
    const csv = 'respondent_id,too_cheap,bargain,expensive,too_expensive\n"r\n1",10,20,30,40';
    const { rows, errors } = parseVwCsv(csv);
    expect(rows).toHaveLength(0);
    expect(errors.length).toBeGreaterThanOrEqual(1);
  });

  it('blocks formula-injection style numeric cells (=1+2)', () => {
    const csv = 'product_name,channel_name,price\nX,D2C,=1+2'.replace(',', ',');
    const { rows, errors } = parseCompetitorCsv(csv);
    expect(rows).toHaveLength(0);
    expect(errors[0].message).toMatch(/not a number/);
  });

  it('handles mixed CRLF/LF line endings', () => {
    const csv = 'respondent_id,price_point,would_buy\r\nr1,50,yes\nr2,60,no\r\n';
    const { rows, errors } = parseGgCsv(csv);
    expect(errors).toHaveLength(0);
    expect(rows).toHaveLength(2);
  });
});
