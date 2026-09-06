'use server';

import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import {
  competitorRowSchema,
  ggRowSchema,
  parseCompetitorCsv,
  parseGgCsv,
  parseVwCsv,
  vwRowSchema,
} from '@/lib/market-data';

function zArray<T extends z.ZodTypeAny>(schema: T, rows: unknown): z.infer<T>[] {
  if (!Array.isArray(rows)) throw new Error('rows must be an array');
  return (rows as unknown[]).map((r) => schema.parse(r));
}

async function requireOwnedProject(projectId: string) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) throw new Error('UNAUTHORIZED');
  const userId = String((session.user as { id?: string }).id ?? '');
  if ((session.user as { status?: string }).status !== 'APPROVED') throw new Error('FORBIDDEN');

  const project = await prisma.project.findFirst({
    where: { id: projectId, company: { userId } },
    select: { id: true },
  });
  if (!project) throw new Error('NOT_FOUND');
  return projectId;
}

export interface ImportResult {
  inserted: number;
  errors: { line: number; message: string }[];
}

// ── Surveys ─────────────────────────────────────────────────────────────────
export async function saveVwResponsesAction(projectId: string, rows: unknown): Promise<ImportResult> {
  await requireOwnedProject(projectId);
  const list = zArray(vwRowSchema, rows);
  await prisma.surveyResponse.createMany({
    data: list.map((r) => ({
      projectId,
      method: 'vw',
      payload: JSON.stringify(r),
      source: 'manual',
      respondentId: r.respondentId,
    })),
  });
  return { inserted: list.length, errors: [] };
}

export async function saveGgResponsesAction(projectId: string, rows: unknown): Promise<ImportResult> {
  await requireOwnedProject(projectId);
  const list = zArray(ggRowSchema, rows);
  await prisma.surveyResponse.createMany({
    data: list.map((r) => ({
      projectId,
      method: 'gg',
      payload: JSON.stringify(r),
      source: 'manual',
      respondentId: r.respondentId,
    })),
  });
  return { inserted: list.length, errors: [] };
}

export async function importVwCsvAction(projectId: string, csv: string): Promise<ImportResult> {
  await requireOwnedProject(projectId);
  const { rows, errors } = parseVwCsv(csv);
  if (rows.length > 0) {
    await prisma.surveyResponse.createMany({
      data: rows.map((r) => ({
        projectId,
        method: 'vw',
        payload: JSON.stringify(r),
        source: 'csv',
        respondentId: r.respondentId,
      })),
    });
  }
  return { inserted: rows.length, errors };
}

export async function importGgCsvAction(projectId: string, csv: string): Promise<ImportResult> {
  await requireOwnedProject(projectId);
  const { rows, errors } = parseGgCsv(csv);
  if (rows.length > 0) {
    await prisma.surveyResponse.createMany({
      data: rows.map((r) => ({
        projectId,
        method: 'gg',
        payload: JSON.stringify(r),
        source: 'csv',
        respondentId: r.respondentId,
      })),
    });
  }
  return { inserted: rows.length, errors };
}

// ── Competitor prices ───────────────────────────────────────────────────────
export async function saveCompetitorPriceAction(
  projectId: string,
  input: unknown,
): Promise<ImportResult> {
  await requireOwnedProject(projectId);
  const row = competitorRowSchema.parse(input);
  // Optional provenance URL from web price research — stored in `source`.
  const sourceUrl =
    typeof (input as { sourceUrl?: unknown })?.sourceUrl === 'string'
      ? (input as { sourceUrl: string }).sourceUrl.trim()
      : '';
  const source =
    sourceUrl.length > 0 && /^https?:\/\/\S+$/.test(sourceUrl) && sourceUrl.length <= 500
      ? sourceUrl
      : 'manual';
  await prisma.competitorPrice.create({
    data: {
      projectId,
      productName: row.productName,
      channelName: row.channelName,
      region: row.region,
      price: row.price,
      currency: row.currency,
      observedAt: new Date(`${row.observedAt}T00:00:00Z`),
      source,
    },
  });
  return { inserted: 1, errors: [] };
}

export async function importCompetitorCsvAction(
  projectId: string,
  csv: string,
): Promise<ImportResult> {
  await requireOwnedProject(projectId);
  const { rows, errors } = parseCompetitorCsv(csv);
  if (rows.length > 0) {
    await prisma.competitorPrice.createMany({
      data: rows.map((r) => ({
        projectId,
        productName: r.productName,
        channelName: r.channelName,
        region: r.region,
        price: r.price,
        currency: r.currency,
        observedAt: new Date(`${r.observedAt}T00:00:00Z`),
        source: 'csv',
      })),
    });
  }
  return { inserted: rows.length, errors };
}

// ── Read model ──────────────────────────────────────────────────────────────
export async function listMarketDataAction(projectId: string) {
  await requireOwnedProject(projectId);
  const [vwCount, ggCount, compCount, recentCompetitor] = await Promise.all([
    prisma.surveyResponse.count({ where: { projectId, method: 'vw' } }),
    prisma.surveyResponse.count({ where: { projectId, method: 'gg' } }),
    prisma.competitorPrice.count({ where: { projectId } }),
    prisma.competitorPrice.findMany({
      where: { projectId },
      orderBy: { observedAt: 'desc' },
      take: 20,
    }),
  ]);
  return { vwCount, ggCount, compCount, recentCompetitor };
}
