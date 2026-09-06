'use server';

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

export async function getUsersAction() {
  await ensureAdmin();
  
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      status: true,
      createdAt: true,
      companies: {
        select: {
          id: true,
          _count: {
            select: { projects: true }
          }
        }
      },
      _count: {
        select: { companies: true }
      }
    }
  });

  return users.map(user => ({
    ...user,
    projectCount: user.companies.reduce((acc, curr) => acc + curr._count.projects, 0)
  }));
}

export async function updateUserStatusAction(userId: string, status: 'APPROVED' | 'REJECTED' | 'PENDING' | 'DISABLED') {
  await ensureAdmin();

  await prisma.user.update({
    where: { id: userId },
    data: { status }
  });

  revalidatePath('/admin/users');
  return { success: true };
}

export async function deleteUserAction(userId: string) {
  await ensureAdmin();
  const session = await getServerSession(authOptions);
  const selfId = (session?.user as any)?.id;

  if (userId === selfId) {
    return { success: false, error: 'CANNOT_DELETE_SELF' };
  }

  const target = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, role: true },
  });
  if (!target) return { success: false, error: 'NOT_FOUND' };

  if (target.role === 'ADMIN') {
    const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });
    if (adminCount <= 1) {
      return { success: false, error: 'LAST_ADMIN' };
    }
  }

  // Companies → Projects → snapshots/surveys cascade via FK onDelete: Cascade.
  await prisma.user.delete({ where: { id: userId } });

  revalidatePath('/admin/users');
  return { success: true };
}

export async function getAdminStatsAction() {
  await ensureAdmin();
  
  const [userCount, companyCount, projectCount] = await Promise.all([
    prisma.user.count(),
    prisma.company.count(),
    prisma.project.count()
  ]);
  
  const pendingUsers = await prisma.user.count({
    where: { status: 'PENDING' }
  });

  return {
    userCount,
    companyCount,
    projectCount,
    pendingUsers
  };
}
import bcrypt from 'bcryptjs';

export async function updateAdminPasswordAction(newPassword: string) {
  await ensureAdmin();
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id;

  if (!userId) throw new Error('Unauthorized');

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  
  await prisma.user.update({
    where: { id: userId },
    data: { 
      password: hashedPassword,
      mustChangePassword: false
    }
  });

  return { success: true };
}
