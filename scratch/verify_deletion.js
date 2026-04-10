const { PrismaClient } = require("./src/generated/prisma");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.resolve(process.cwd(), "prisma", "dev.db");

async function checkSpecificOrphans(deletedId) {
  const sqlite = new Database(dbPath);
  // Ensure we check WITH foreign keys on just in case, though for querying it doesn't matter much.
  const adapter = new PrismaBetterSqlite3(sqlite);
  const prisma = new PrismaClient({ adapter });

  try {
    console.log(`Checking for orphans of project ID: ${deletedId}`);
    
    const orphans = {
        Project: await prisma.project.count({ where: { id: deletedId } }),
        Product: await prisma.product.count({ where: { projectId: deletedId } }),
        CostItem: await prisma.costItem.count({ where: { projectId: deletedId } }),
        LaborItem: await prisma.laborItem.count({ where: { projectId: deletedId } }),
        FinancialStatement: await prisma.financialStatement.count({ where: { projectId: deletedId } }),
    };

    console.log("Record counts for the deleted ID:");
    console.log(JSON.stringify(orphans, null, 2));

    let totalRemaining = Object.values(orphans).reduce((a, b) => a + b, 0);
    if (totalRemaining > 0) {
        console.log("\nVERIFICATION FAILED: Data still remains in the database!");
    } else {
        console.log("\nVERIFICATION SUCCESS: All data related to the project has been wiped from the database.");
    }

  } catch (error) {
    console.error("Error checking orphans:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// ID from subagent: cmnrgq9cm00afmc4vsrfefluj
checkSpecificOrphans("cmnrgq9cm00afmc4vsrfefluj");
