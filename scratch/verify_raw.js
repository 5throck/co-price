const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.resolve(process.cwd(), "prisma", "dev.db");

function checkRawSql(deletedId) {
  const db = new Database(dbPath);
  
  try {
    const tables = ["Project", "Product", "CostItem", "LaborItem", "FinancialStatement"];
    const results = {};
    
    tables.forEach(table => {
      const column = (table === "Project") ? "id" : "projectId";
      const row = db.prepare(`SELECT COUNT(*) as count FROM ${table} WHERE ${column} = ?`).get(deletedId);
      results[table] = row.count;
    });

    console.log("Raw SQL record counts for ID " + deletedId + ":");
    console.log(JSON.stringify(results, null, 2));

    const total = Object.values(results).reduce((a, b) => a + b, 0);
    if (total === 0) {
      console.log("VERIFICATION SUCCESS: No records found in any related table.");
    } else {
      console.log("VERIFICATION FAILED: Some records still exist.");
    }
  } catch (err) {
    console.error("Error query database:", err);
  } finally {
    db.close();
  }
}

checkRawSql("cmnrgq9cm00afmc4vsrfefluj");
