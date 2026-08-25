'use server';

import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { consumerParamsSchema } from '@/lib/engine/price-path';
import { wholesaleParamsSchema as tradeTermsSchema } from '@/lib/engine/trade-terms';
import { scopeSchema } from '@/lib/engine/policy-scope';

/**
 * Two-track persistence (biz_logic §9):
 *  - ConsumerPricePlan  → PRICE track shelf paths
 *  - TradeTerm          → PRICING track trade terms
 */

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
}

async function requireOwnedRow(
  model: 'consumerPricePlan' | 'tradeTerm',
  id: string,
) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) throw new Error('UNAUTHORIZED');
  const userId = String((session.user as { id?: string }).id ?? '');
  const owned =
    model === 'consumerPricePlan'
      ? await prisma.consumerPricePlan.findFirst({
          where: { id, project: { company: { userId } } },
          select: { id: true },
        })
      : await prisma.tradeTerm.findFirst({
          where: { id, project: { company: { userId } } },
          select: { id: true },
        });
  if (!owned) throw new Error('NOT_FOUND');
}

// ── PRICE track ─────────────────────────────────────────────────────────────
const planInputSchema = z.object({
  kind: z.string().min(1),
  scope: scopeSchema.default({}),
  params: z.unknown(),
  effectiveFrom: z.number().int().min(1).max(120).optional(),
});


export async function saveConsumerPricePlanAction(
  projectId: string,
  input: unknown,
): Promise<{ id: string }> {
  await requireOwnedProject(projectId);
  const p = planInputSchema.parse(input);
  const parsed = consumerParamsSchema.safeParse({ ...((p.params as object) ?? {}), kind: p.kind });
  if (!parsed.success) throw new Error('INVALID_CONSUMER_PARAMS');

  const created = await prisma.consumerPricePlan.create({
    data: {
      projectId,
      kind: p.kind,
      scope: JSON.stringify(p.scope),
      params: JSON.stringify(parsed.data),
      effectiveFrom: p.effectiveFrom,
    },
    select: { id: true },
  });
  return { id: created.id };
}

export async function listConsumerPricePlansAction(projectId: string) {
  await requireOwnedProject(projectId);
  const rows = await prisma.consumerPricePlan.findMany({
    where: { projectId },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });
  return rows.map((r) => ({
    ...r,
    scope: JSON.parse(r.scope || '{}'),
    params: JSON.parse(r.params || '{}'),
    createdAt: r.createdAt.toISOString(),
  }));
}

// ── PRICING track ───────────────────────────────────────────────────────────
const termInputSchema = z.object({
  kind: z.string().min(1),
  scope: scopeSchema.default({}),
  params: z.unknown(),
  settlement: z.enum(['on_invoice', 'bill_back']).default('on_invoice'),
  effectiveFrom: z.number().int().min(1).max(120).optional(),
  recognitionLagMonths: z.number().int().min(0).max(12).default(0),
  tradeLineId: z.string().optional(),
});

export async function saveTradeTermAction(projectId: string, input: unknown): Promise<{ id: string }> {
  await requireOwnedProject(projectId);
  const t = termInputSchema.parse(input);
  const parsed = tradeTermsSchema.safeParse({ ...((t.params as object) ?? {}), kind: t.kind });
  if (!parsed.success) throw new Error('INVALID_TRADE_TERM_PARAMS');

  const created = await prisma.tradeTerm.create({
    data: {
      projectId,
      kind: t.kind,
      scope: JSON.stringify(t.scope),
      params: JSON.stringify(parsed.data),
      settlement: t.settlement,
      effectiveFrom: t.effectiveFrom,
      recognitionLagMonths: t.recognitionLagMonths,
      ...(t.tradeLineId ? { tradeLineId: t.tradeLineId } : {}),
    },
    select: { id: true },
  });
  return { id: created.id };
}

export async function listTradeTermsAction(projectId: string) {
  await requireOwnedProject(projectId);
  const rows = await prisma.tradeTerm.findMany({
    where: { projectId },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });
  return rows.map((r) => ({
    ...r,
    scope: JSON.parse(r.scope || '{}'),
    params: JSON.parse(r.params || '{}'),
    createdAt: r.createdAt.toISOString(),
  }));
}

// ── Common toggle/delete across both tracks ────────────────────────────────
export async function togglePricingConfigAction(
  track: 'plan' | 'term',
  id: string,
  active: boolean,
): Promise<void> {
  if (track === 'plan') {
    await requireOwnedRow('consumerPricePlan', id);
    await prisma.consumerPricePlan.update({ where: { id }, data: { active } });
  } else {
    await requireOwnedRow('tradeTerm', id);
    await prisma.tradeTerm.update({ where: { id }, data: { active } });
  }
}

export async function deletePricingConfigAction(track: 'plan' | 'term', id: string): Promise<void> {
  if (track === 'plan') {
    await requireOwnedRow('consumerPricePlan', id);
    await prisma.consumerPricePlan.delete({ where: { id } });
  } else {
    await requireOwnedRow('tradeTerm', id);
    await prisma.tradeTerm.delete({ where: { id } });
  }
}
