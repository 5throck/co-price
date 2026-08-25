'use server';

import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import {
  consumerParamsSchema,
  scopeSchema,
  wholesaleParamsSchema,
} from '@/lib/engine/pricing-policy';

const policyInputSchema = z.object({
  layer: z.enum(['wholesale', 'consumer']),
  kind: z.string().min(1),
  scope: scopeSchema.default({}),
  params: z.unknown(),
  effectiveFrom: z.number().int().min(1).max(120).optional(),
  recognitionLagMonths: z.number().int().min(0).max(12).default(0),
  tradeLineId: z.string().optional(),
});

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

function validateLayerPayload(layer: 'wholesale' | 'consumer', kind: string, params: unknown) {
  if (layer === 'wholesale') {
    const parsed = wholesaleParamsSchema.safeParse({ ...((params as object) ?? {}), kind });
    if (!parsed.success) throw new Error('INVALID_WHOLESALE_PARAMS');
    return parsed.data;
  }
  const parsed = consumerParamsSchema.safeParse({ ...((params as object) ?? {}), kind });
  if (!parsed.success) throw new Error('INVALID_CONSUMER_PARAMS');
  return parsed.data;
}

export async function savePricingPolicyAction(
  projectId: string,
  input: unknown,
): Promise<{ id: string }> {
  await requireOwnedProject(projectId);
  const p = policyInputSchema.parse(input);
  // Layer/kind cross-validation
  const validated = validateLayerPayload(p.layer, p.kind, p.params);

  const created = await prisma.pricingPolicy.create({
    data: {
      projectId,
      layer: p.layer,
      kind: p.kind,
      scope: JSON.stringify(p.scope),
      params: JSON.stringify(validated),
      effectiveFrom: p.effectiveFrom,
      recognitionLagMonths: p.layer === 'wholesale' ? p.recognitionLagMonths : 0,
      ...(p.tradeLineId ? { tradeLineId: p.tradeLineId } : {}),
    },
    select: { id: true },
  });
  return { id: created.id };
}

export async function listPricingPoliciesAction(projectId: string, layer?: 'wholesale' | 'consumer') {
  await requireOwnedProject(projectId);
  const rows = await prisma.pricingPolicy.findMany({
    where: { projectId, ...(layer ? { layer } : {}) },
    orderBy: [{ layer: 'asc' }, { createdAt: 'desc' }],
    take: 100,
  });
  return rows.map((r) => ({
    id: r.id,
    layer: r.layer,
    kind: r.kind,
    scope: JSON.parse(r.scope || '{}'),
    params: JSON.parse(r.params || '{}'),
    effectiveFrom: r.effectiveFrom,
    recognitionLagMonths: r.recognitionLagMonths,
    active: r.active,
    tradeLineId: r.tradeLineId,
    createdAt: r.createdAt.toISOString(),
  }));
}

export async function togglePricingPolicyAction(id: string, active: boolean): Promise<void> {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) throw new Error('UNAUTHORIZED');
  const userId = String((session.user as { id?: string }).id ?? '');
  const owned = await prisma.pricingPolicy.findFirst({
    where: { id, project: { company: { userId } } },
    select: { id: true },
  });
  if (!owned) throw new Error('NOT_FOUND');
  await prisma.pricingPolicy.update({ where: { id }, data: { active } });
}

export async function deletePricingPolicyAction(id: string): Promise<void> {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) throw new Error('UNAUTHORIZED');
  const userId = String((session.user as { id?: string }).id ?? '');
  const owned = await prisma.pricingPolicy.findFirst({
    where: { id, project: { company: { userId } } },
    select: { id: true },
  });
  if (!owned) throw new Error('NOT_FOUND');
  await prisma.pricingPolicy.delete({ where: { id } });
}
