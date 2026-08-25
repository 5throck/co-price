'use server';

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { simulate } from '@/lib/simulation';
import { migrateStateFromDb } from '@/lib/utils/stateMigration';
import type { MonthlyData, SimulationState } from '@/lib/types';
import { buildYearlyTriView, type TriViewYear } from '@/lib/engine/snapshot-compare';

async function requireOwnedProject(projectId: string) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) throw new Error('UNAUTHORIZED');
  const userId = String((session.user as { id?: string }).id ?? '');
  if ((session.user as { status?: string }).status !== 'APPROVED') throw new Error('FORBIDDEN');

  const project = await prisma.project.findFirst({
    where: { id: projectId, company: { userId } },
    select: { id: true, stateData: true },
  });
  if (!project) throw new Error('NOT_FOUND');
  return project;
}

async function requireOwnedSnapshot(snapshotId: string) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) throw new Error('UNAUTHORIZED');
  const userId = String((session.user as { id?: string }).id ?? '');

  const snap = await prisma.scenarioSnapshot.findFirst({
    where: { id: snapshotId, project: { company: { userId } } },
    select: { id: true, projectId: true, stateData: true, label: true },
  });
  if (!snap) throw new Error('NOT_FOUND');
  return snap;
}

function parseState(stateData: string): SimulationState {
  return migrateStateFromDb(JSON.parse(stateData));
}

export async function createSnapshotAction(
  projectId: string,
  label: string,
  note?: string,
): Promise<{ id: string }> {
  const project = await requireOwnedProject(projectId);
  if (!project.stateData) throw new Error('NO_STATE_SAVED');
  const clean = label.trim().slice(0, 80);
  if (!clean) throw new Error('LABEL_REQUIRED');

  const snap = await prisma.scenarioSnapshot.create({
    data: {
      projectId,
      label: clean,
      stateData: project.stateData,
      note: note?.slice(0, 500),
    },
    select: { id: true },
  });
  return { id: snap.id };
}

export async function listSnapshotsAction(projectId: string) {
  await requireOwnedProject(projectId);
  const snaps = await prisma.scenarioSnapshot.findMany({
    where: { projectId },
    orderBy: { createdAt: 'desc' },
    select: { id: true, label: true, note: true, createdAt: true },
    take: 50,
  });
  return snaps.map((s) => ({ ...s, createdAt: s.createdAt.toISOString() }));
}

export async function deleteSnapshotAction(snapshotId: string): Promise<void> {
  await requireOwnedSnapshot(snapshotId);
  await prisma.scenarioSnapshot.delete({ where: { id: snapshotId } });
}

export interface ComparisonResult {
  labelA: string;
  labelB: string;
  years: TriViewYear[];
}

export async function compareSnapshotsAction(aId: string, bId: string): Promise<ComparisonResult> {
  const [a, b] = await Promise.all([requireOwnedSnapshot(aId), requireOwnedSnapshot(bId)]);

  const runBoth = async (stateData: string): Promise<MonthlyData[]> =>
    simulate(parseState(stateData));

  const [resultsA, resultsB] = await Promise.all([runBoth(a.stateData), runBoth(b.stateData)]);
  return {
    labelA: a.label,
    labelB: b.label,
    years: buildYearlyTriView(resultsA, resultsB, { maxYears: 10 }),
  };
}
