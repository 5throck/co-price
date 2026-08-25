/**
 * Market research data ingestion — pure parsers + row schemas (Phase 3-C/H-2).
 * Used by server actions for manual entry and CSV import (SurveyResponse /
 * CompetitorPrice persistence per the approved batch schema).
 *
 * Hardening (H-2, adversarial suite): ASCII control characters rejected at the
 * schema boundary so hostile CSV payloads cannot smuggle injection bytes into
 * persisted JSON.
 */
import { z } from 'zod';

// ── Row schemas ─────────────────────────────────────────────────────────────
/** Text that rejects ASCII control characters (injection-safe ingestion). */
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/;
const safeText = (min: number, max: number) =>
  z.string().min(min).max(max).refine((s) => !CONTROL_CHARS.test(s), {
    message: 'control characters are not allowed',
  });

export const vwRowSchema = z
  .object({
    respondentId: safeText(1, 64),
    tooCheap: z.number().positive(),
    bargain: z.number().positive(),
    expensive: z.number().positive(),
    tooExpensive: z.number().positive(),
  })
  .refine((r) => r.tooCheap < r.bargain && r.bargain < r.expensive && r.expensive < r.tooExpensive, {
    message: 'thresholds must be strictly increasing: too_cheap < bargain < expensive < too_expensive',
  });

export const ggRowSchema = z.object({
  respondentId: safeText(1, 64),
  pricePoint: z.number().positive(),
  wouldBuy: z.boolean(),
});

export const competitorRowSchema = z.object({
  productName: safeText(1, 120),
  channelName: safeText(1, 80),
  region: z
    .string()
    .min(2)
    .max(8)
    .refine((s) => !CONTROL_CHARS.test(s), { message: 'control characters are not allowed' })
    .default('KR'),
  price: z.number().positive(),
  currency: z.string().length(3).toUpperCase().default('USD'),
  observedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((s) => !Number.isNaN(Date.parse(s)), { message: 'invalid date' }),
});

export type VwRow = z.infer<typeof vwRowSchema>;
export type GgRow = z.infer<typeof ggRowSchema>;
export type CompetitorRow = z.infer<typeof competitorRowSchema>;

export interface ParseResult<T> {
  rows: T[];
  errors: { line: number; message: string }[];
}

// ── Minimal CSV (RFC-4180 subset: quoted fields, embedded commas) ───────────
export function splitCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

function parseCsv(csv: string): { header: string[]; lines: { lineNo: number; cells: string[] }[] } {
  const lines = csv.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const [head, ...rest] = lines;
  return {
    header: splitCsvLine(head.replace(/^\uFEFF/, '')).map((h) => h.toLowerCase()),
    lines: rest.map((l, i) => ({ lineNo: i + 2, cells: splitCsvLine(l) })),
  };
}

const numOrThrow = (raw: string): number => {
  const v = Number(raw.replace(/,/g, ''));
  if (!Number.isFinite(v)) throw new Error(`not a number: "${raw}"`);
  return v;
};

// ── Public parsers ──────────────────────────────────────────────────────────
export function parseVwCsv(csvInput: string): ParseResult<VwRow> {
  const csv = csvInput.replace(/^\uFEFF/, '');
  const { header, lines } = parseCsv(csv);
  const idx = (k: string) => header.indexOf(k);
  const need = ['respondent_id', 'too_cheap', 'bargain', 'expensive', 'too_expensive'];
  const missing = need.filter((k) => idx(k) === -1);
  if (missing.length > 0) return { rows: [], errors: [{ line: 1, message: `missing columns: ${missing.join(', ')}` }] };

  const rows: VwRow[] = [];
  const errors: { line: number; message: string }[] = [];
  for (const { lineNo, cells } of lines) {
    try {
      const row = vwRowSchema.parse({
        respondentId: cells[idx('respondent_id')],
        tooCheap: numOrThrow(cells[idx('too_cheap')]),
        bargain: numOrThrow(cells[idx('bargain')]),
        expensive: numOrThrow(cells[idx('expensive')]),
        tooExpensive: numOrThrow(cells[idx('too_expensive')]),
      });
      rows.push(row);
    } catch (err) {
      errors.push({ line: lineNo, message: err instanceof z.ZodError ? err.issues[0].message : (err as Error).message });
    }
  }
  return { rows, errors };
}

export function parseGgCsv(csvInput: string): ParseResult<GgRow> {
  const csv = csvInput.replace(/^\uFEFF/, '');
  const { header, lines } = parseCsv(csv);
  const idx = (k: string) => header.indexOf(k);
  const missing = ['respondent_id', 'price_point', 'would_buy'].filter((k) => idx(k) === -1);
  if (missing.length > 0) return { rows: [], errors: [{ line: 1, message: `missing columns: ${missing.join(', ')}` }] };

  const rows: GgRow[] = [];
  const errors: { line: number; message: string }[] = [];
  const truthy = new Set(['true', '1', 'yes', 'y']);
  for (const { lineNo, cells } of lines) {
    try {
      const wbRaw = (cells[idx('would_buy')] ?? '').toLowerCase();
      if (!truthy.has(wbRaw) && !['false', '0', 'no', 'n'].includes(wbRaw)) {
        throw new Error(`would_buy must be boolean-like: "${cells[idx('would_buy')]}"`);
      }
      const row = ggRowSchema.parse({
        respondentId: cells[idx('respondent_id')],
        pricePoint: numOrThrow(cells[idx('price_point')]),
        wouldBuy: truthy.has(wbRaw),
      });
      rows.push(row);
    } catch (err) {
      errors.push({ line: lineNo, message: err instanceof z.ZodError ? err.issues[0].message : (err as Error).message });
    }
  }
  return { rows, errors };
}

export function parseCompetitorCsv(csvInput: string): ParseResult<CompetitorRow> {
  const csv = csvInput.replace(/^\uFEFF/, '');
  const { header, lines } = parseCsv(csv);
  const idx = (k: string) => header.indexOf(k);
  const missing = ['product_name', 'channel_name', 'price'].filter((k) => idx(k) === -1);
  if (missing.length > 0) return { rows: [], errors: [{ line: 1, message: `missing columns: ${missing.join(', ')}` }] };

  const rows: CompetitorRow[] = [];
  const errors: { line: number; message: string }[] = [];
  for (const { lineNo, cells } of lines) {
    try {
      const row = competitorRowSchema.parse({
        productName: cells[idx('product_name')],
        channelName: cells[idx('channel_name')],
        region: idx('region') !== -1 && cells[idx('region')] ? cells[idx('region')] : 'KR',
        price: numOrThrow(cells[idx('price')]),
        currency: idx('currency') !== -1 && cells[idx('currency')] ? cells[idx('currency')] : 'USD',
        observedAt:
          idx('observed_at') !== -1 && cells[idx('observed_at')]
            ? cells[idx('observed_at')]
            : new Date().toISOString().slice(0, 10),
      });
      rows.push(row);
    } catch (err) {
      errors.push({ line: lineNo, message: err instanceof z.ZodError ? err.issues[0].message : (err as Error).message });
    }
  }
  return { rows, errors };
}
