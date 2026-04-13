'use server';

import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { SimulationState } from '@/lib/types';

async function getUserId() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id;
  if (!userId) throw new Error('Unauthorized');
  return userId;
}

// --- Company Actions ---

export async function createCompanyAction(name: string) {
  const userId = await getUserId();
  
  const company = await prisma.company.create({
    data: {
      userId,
      name,
    }
  });

  revalidatePath('/companies');
  return { success: true, company };
}

export async function getCompaniesAction() {
  const userId = await getUserId();
  return prisma.company.findMany({
    where: { userId },
    include: {
      _count: {
        select: { projects: true }
      }
    },
    orderBy: { updatedAt: 'desc' }
  });
}

// --- Project Actions ---

export async function createProjectAction(companyId: string, name: string, industry: string, initialState: SimulationState) {
  const userId = await getUserId();
  
  // Verify company ownership
  const company = await prisma.company.findUnique({
    where: { id: companyId, userId }
  });
  
  if (!company) throw new Error('Company not found or unauthorized');

  // Create project without stateData first to get the generated ID
  const project = await prisma.project.create({
    data: { companyId, name, industry }
  });

  // Now build finalState with the real ID and persist in a single update
  const finalState = {
    ...initialState,
    project: {
      id: project.id,
      name,
      industry,
      createdAt: project.createdAt
    }
  };

  await prisma.project.update({
    where: { id: project.id },
    data: { stateData: JSON.stringify(finalState) }
  });

  revalidatePath(`/companies/${companyId}/projects`);
  return { success: true, project };
}

export async function getProjectsAction(companyId: string) {
  const userId = await getUserId();
  
  // Verify company ownership
  const company = await prisma.company.findUnique({
    where: { id: companyId, userId }
  });
  
  if (!company) throw new Error('Company not found or unauthorized');

  return prisma.project.findMany({
    where: { companyId },
    orderBy: { updatedAt: 'desc' }
  });
}

export async function updateCompanyAction(id: string, name: string) {
  const userId = await getUserId();

  const company = await prisma.company.findUnique({ where: { id, userId } });
  if (!company) throw new Error('Company not found or unauthorized');

  const updated = await prisma.company.update({ where: { id }, data: { name } });
  revalidatePath('/companies');
  return { success: true, company: updated };
}

export async function updateProjectNameAction(id: string, name: string) {
  const userId = await getUserId();

  const project = await prisma.project.findFirst({
    where: { id, company: { userId } },
  });
  if (!project) throw new Error('Project not found or unauthorized');

  // stateData 내부의 project.name도 동기화
  let stateData = project.stateData as string;
  try {
    const parsed = JSON.parse(stateData);
    parsed.project = { ...parsed.project, name };
    stateData = JSON.stringify(parsed);
  } catch {}

  const updated = await prisma.project.update({
    where: { id },
    data: { name, stateData },
  });

  revalidatePath(`/companies/${project.companyId}/projects`);
  return { success: true, project: updated };
}

export async function deleteProjectAction(projectId: string) {
  try {
    const userId = await getUserId();
    
    // Verify ownership through company
    const project = await prisma.project.findFirst({
      where: { 
        id: projectId,
        company: { userId }
      }
    });

    if (!project) {
      return { success: false, error: 'Project not found or unauthorized' };
    }

    console.log(`[Project Deletion] Starting deletion of project ${projectId} (Name: ${project.name})`);

    await prisma.project.delete({
      where: { id: projectId }
    });

    console.log(`[Project Deletion] Successfully deleted project ${projectId}`);

    revalidatePath(`/companies/${project.companyId}/projects`);
    return { success: true };
  } catch (error: any) {
    console.error(`[Project Deletion Error] ${error.message}`);
    return { success: false, error: error.message || 'Failed to delete project' };
  }
}
export async function deleteCompanyAction(id: string) {
  try {
    const userId = await getUserId();
    
    // Verify ownership
    const company = await prisma.company.findUnique({
      where: { id, userId }
    });

    if (!company) {
      return { success: false, error: 'Company not found or unauthorized' };
    }

    console.log(`[Company Deletion] Starting deletion of company ${id} (Name: ${company.name})`);

    // Delete the company (cascading deletes handle projects, products, etc.)
    await prisma.company.delete({
      where: { id }
    });

    console.log(`[Company Deletion] Successfully deleted company ${id}`);

    revalidatePath('/companies');
    return { success: true };
  } catch (error: any) {
    console.error(`[Company Deletion Error] ${error.message}`);
    return { success: false, error: error.message || 'Failed to delete company' };
  }
}
