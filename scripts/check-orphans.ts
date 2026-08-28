// @version 1.0.0
import { PrismaClient } from '../src/generated/prisma';

async function checkOrphans() {
  const prisma = new PrismaClient();
  try {
    const projects = await prisma.project.findMany({ select: { id: true } });
    const projectIds = new Set(projects.map(p => p.id));

    const checkTable = async (name: string, model: any) => {
      const items = await model.findMany({ select: { id: true, projectId: true } });
      const orphans = items.filter((i: any) => !projectIds.has(i.projectId));
      console.log(`Table ${name}: found ${items.length} items, ${orphans.length} orphans.`);
      return orphans;
    };

    await checkTable('Product', prisma.product);
    await checkTable('CostItem', prisma.costItem);
    await checkTable('LaborItem', prisma.laborItem);
    await checkTable('FinancialStatement', prisma.financialStatement);

  } catch (e) {
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
}

checkOrphans();
