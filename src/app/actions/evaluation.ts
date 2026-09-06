'use server';

import { z } from 'zod';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { simulate } from '@/lib/simulation';
import { migrateStateFromDb } from '@/lib/utils/stateMigration';
import {
  evaluatePromotionEvent,
  type PromotionEvaluation,
} from '@/lib/engine/promotion-analytics';

const promotionInputSchema = z.object({
  windowMonths: z.array(z.number().int().min(1).max(60)).min(1).max(12),
  contributionRate: z.number().min(0.01).max(1),
  postWindowMonths: z.number().int().min(1).max(6).default(2),
  spendByMonth: z.record(z.string(), z.number().min(0)).default({}),
  siblingDeltaRevenue: z.number().default(0),
  sellInSpikeWithoutSellOut: z.boolean().default(false),
});

export type PromotionInput = z.input<typeof promotionInputSchema>;

async function requireOwnedSnapshot(snapshotId: string) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) throw new Error('UNAUTHORIZED');
  const userId = String((session.user as { id?: string }).id ?? '');

  const snap = await prisma.scenarioSnapshot.findFirst({
    where: { id: snapshotId, project: { company: { userId } } },
    select: { id: true, stateData: true, label: true },
  });
  if (!snap) throw new Error('NOT_FOUND');
  return snap;
}

/**
 * Stage-8 evaluation — [Ref: biz_logic.Section_11]
 * Re-simulates the baseline (no-promotion) and promo snapshots and returns the
 * counterfactual promotion evaluation (netROI, classification, findings).
 */
export async function evaluatePromotionAction(
  baselineId: string,
  promoId: string,
  input: PromotionInput,
): Promise<PromotionEvaluation> {
  const params = promotionInputSchema.parse(input);

  const [baseline, promo] = await Promise.all([
    requireOwnedSnapshot(baselineId),
    requireOwnedSnapshot(promoId),
  ]);

  const runRevenue = async (stateData: string): Promise<number[]> => {
    const monthly = await simulate(migrateStateFromDb(JSON.parse(stateData)));
    return monthly.map((m) => m.revenue);
  };

  const [baselinePath, promoPath] = await Promise.all([
    runRevenue(baseline.stateData),
    runRevenue(promo.stateData),
  ]);

  return evaluatePromotionEvent({
    baselinePath,
    promoPath,
    windowMonths: params.windowMonths,
    postWindowMonths: params.postWindowMonths,
    spendByMonth: Object.fromEntries(
      Object.entries(params.spendByMonth).map(([k, v]) => [Number(k), v]),
    ),
    contributionRate: params.contributionRate,
    siblingDeltaRevenue: params.siblingDeltaRevenue,
    sellInSpikeWithoutSellOut: params.sellInSpikeWithoutSellOut,
  });
}
