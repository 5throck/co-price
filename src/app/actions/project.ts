'use server';

import { prisma } from '@/lib/prisma';
import { SimulationState } from '@/lib/types';
import { recalculateAndSaveFinancialsAction } from './financials';
import { consumerParamsSchema, consumerMultiplierPath } from '@/lib/engine/price-path';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { migrateStateFromDb } from '@/lib/utils/stateMigration';
import { rebaseSimulationState } from '@/lib/i18n/rebase';

/**
 * Fetches the project state from the database.
 * If data doesn't exist, it returns the provided default state.
 */
export async function getProjectStateAction(projectId: string, defaultState: SimulationState): Promise<SimulationState> {
  if (!projectId || projectId.startsWith('p_init') || projectId.startsWith('acme')) {
    return defaultState;
  }

  try {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { stateData: true, name: true, industry: true }
    });

    if (project && project.stateData) {
      const savedState = JSON.parse(project.stateData) as SimulationState;
      // Migrate: normalize percentage fields that may be stored in 0-100 format (pre-standardization)
      const migratedState = migrateStateFromDb(savedState);
      
      // [CANONICAL REBASE]
      // If the stored data is in USD (Canonical Form) but the user's preferred currency 
      // (saved in the state object) is NOT USD, rebase numeric values back to that currency.
      let stateToReturn = migratedState;
      if (stateToReturn.currency && stateToReturn.currency.code !== 'USD' && stateToReturn.currency.exchangeRate) {
        stateToReturn = rebaseSimulationState(stateToReturn, stateToReturn.currency.exchangeRate, stateToReturn.currency.code);
      }

      // Merge with defaultState to ensure new fields in SimulationState interface (from code updates) are present
      const merged = {
        ...defaultState,
        ...stateToReturn,
        project: {
          ...defaultState.project,
          ...stateToReturn.project,
          id: projectId,
          name: project.name,
          industry: project.industry,
          createdAt: stateToReturn.project?.createdAt ? new Date(stateToReturn.project.createdAt) : new Date()
        }
      };

      // PRICE track injection (§9.2): fold active ConsumerPricePlans into
      // per-product yearly shelf factors. January-sampled annual factor;
      // channel-scoped plan injection is a documented roadmap item.
      try {
        const plans = await prisma.consumerPricePlan.findMany({
          where: { projectId, active: true },
          select: { kind: true, params: true },
        });
        if (plans.length > 0) {
          const years = merged.config.simulationPeriodYears ?? 5;
          const map: Record<string, number[]> = {};
          for (const p of (merged.products ?? [])) map[p.id] = Array(years).fill(1);
          for (const plan of plans) {
            const raw = JSON.parse(plan.params || '{}') as Record<string, unknown>;
            const parsed = consumerParamsSchema.safeParse({ ...raw, kind: plan.kind });
            if (!parsed.success) continue;
            const path = consumerMultiplierPath(1, parsed.data, years * 12);
            for (const pid of Object.keys(map)) {
              for (let y = 0; y < years; y++) {
                map[pid][y] *= path[y * 12] ?? 1; // January-sampled annual factor
              }
            }
          }
          if (Object.keys(map).length > 0) {
            merged.config.shelfPathByProduct = map;
          }
        }
      } catch {
        // Injection is best-effort — engine stays at factor 1 on failure.
      }

      return merged;
    }
  } catch (error) {
    console.error('Failed to fetch project state:', error);
  }

  return defaultState;
}

/**
 * Saves the entire simulation state to the database as a JSON blob.
 * Also triggers a background recalculation of financial reports.
 */
export async function saveProjectStateAction(projectId: string, state: SimulationState) {
  if (!projectId || projectId.startsWith('p_init') || projectId.startsWith('acme') || projectId === 'kbeauty') {
    return { success: false, message: 'Transient project ID. Save ignored.' };
  }

  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    if (!userId) {
      return { success: false, message: 'Unauthorized' };
    }

    // Verify project belongs to user through company chain
    const project = await prisma.project.findFirst({
        where: { 
            id: projectId,
            company: { userId }
        }
    });

    if (!project) {
        return { success: false, message: 'Project not found or unauthorized' };
    }

    // [CANONICAL REBASE]
    // Ensure the database always stores values in USD (Base Currency).
    // If the active memory state is in another currency, rebase back to USD before saving.
    let stateToSave = state;
    if (state.currency && state.currency.code !== 'USD' && state.currency.exchangeRate) {
        const inverseRatio = 1 / state.currency.exchangeRate;
        stateToSave = rebaseSimulationState(state, inverseRatio, 'USD');
        // Keep the currency code in the save object so we know what they PREFER,
        // but the numeric values in the seeds are now USD-normalized.
    }

    const serializedState = JSON.stringify(stateToSave);

    await prisma.project.update({
      where: { id: projectId },
      data: { 
        stateData: serializedState,
        name: state.project?.name || "Untitled Project",
        industry: state.project?.industry || "Simulation"
      }
    });

    // Recalculate financial reports to keep them in sync with the new state inputs
    // We don't necessarily need to wait for this to finish to return success to the UI
    recalculateAndSaveFinancialsAction(projectId, state).catch(e => {
        console.error('Background financial sync failed:', e);
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to save project state:', error);
    return { success: false, error: String(error) };
  }
}
