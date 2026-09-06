'use server';

import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  if ((session?.user as any)?.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }
}

const exchangeRateSchema = z.object({
  code: z.string().trim().min(3).max(3).toUpperCase(),
  rate: z.number().positive().max(1_000_000),
  benchmarkDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
});

const masterConfigSchema = z.object({
  key: z.string().trim().min(1).max(120).regex(/^[a-z0-9._-]+$/i),
  value: z.string().min(1).max(4000),
});

export async function getMasterDataAction() {
  await ensureAdmin();
  const [rates, configs] = await Promise.all([
    prisma.exchangeRate.findMany({ orderBy: { code: 'asc' } }),
    prisma.masterConfig.findMany({ orderBy: { key: 'asc' } }),
  ]);
  return {
    rates: rates.map((r) => ({
      ...r,
      benchmarkDate: r.benchmarkDate.toISOString(),
      lastSync: r.lastSync.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    })),
    configs,
  };
}

export async function upsertExchangeRateAction(input: {
  code: string;
  rate: number;
  benchmarkDate: string;
}) {
  await ensureAdmin();
  const data = exchangeRateSchema.parse(input);
  const benchmarkDate = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(data.benchmarkDate)
      ? `${data.benchmarkDate}T00:00:00.000Z`
      : data.benchmarkDate,
  );
  await prisma.exchangeRate.upsert({
    where: { code: data.code },
    create: { code: data.code, rate: data.rate, benchmarkDate },
    update: { rate: data.rate, benchmarkDate, lastSync: new Date() },
  });
  revalidatePath('/admin/master-data');
  return { success: true };
}

export async function deleteExchangeRateAction(code: string) {
  await ensureAdmin();
  await prisma.exchangeRate.delete({ where: { code: code.toUpperCase() } });
  revalidatePath('/admin/master-data');
  return { success: true };
}

export async function upsertMasterConfigAction(input: { key: string; value: string }) {
  await ensureAdmin();
  const data = masterConfigSchema.parse(input);
  JSON.parse(data.value); // must be valid JSON
  await prisma.masterConfig.upsert({
    where: { key: data.key },
    create: { key: data.key, value: data.value },
    update: { value: data.value },
  });
  revalidatePath('/admin/master-data');
  return { success: true };
}

export async function deleteMasterConfigAction(key: string) {
  await ensureAdmin();
  await prisma.masterConfig.delete({ where: { key } });
  revalidatePath('/admin/master-data');
  return { success: true };
}
