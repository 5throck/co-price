const { PrismaClient } = require("./src/generated/prisma");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
const path = require("path");

const dbPath = path.resolve(process.cwd(), "prisma", "dev.db");

async function checkOrphans() {
  const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
  const prisma = new PrismaClient({ adapter });

  try {
    const projectIds = (await prisma.project.findMany({ select: { id: true } })).map(p => p.id);
    
    const orphans = {
        Product: await prisma.product.count({ where: { projectId: { notIn: projectIds } } }),
        CostItem: await prisma.costItem.count({ where: { projectId: { notIn: projectIds } } }),
        LaborItem: await prisma.laborItem.count({ where: { projectId: { notIn: projectIds } } }),
        FinancialStatement: await prisma.financialStatement.count({ where: { projectId: { notIn: projectIds } } }),
    };

    console.log("Orphaned records count:");
    console.log(JSON.stringify(orphans, null, 2));

    let totalOrphans = Object.values(orphans).reduce((a, b) => a + b, 0);
    if (totalOrphans > 0) {
        console.log("\nFound orphans! Cascade delete is likely NOT working.");
    } else {
        console.log("\nNo orphans found. Cascade delete seems to be working.");
    }

  } catch (error) {
    console.error("Error checking orphans:", error);
  } finally {
    await prisma.$disconnect();
  }
}

checkOrphans();
