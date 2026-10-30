-- CreateTable
CREATE TABLE "IncomeStatement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "financialStatementId" TEXT NOT NULL,
    "revenue" REAL NOT NULL DEFAULT 0,
    "cogsVariable" REAL NOT NULL DEFAULT 0,
    "cogsFixed" REAL NOT NULL DEFAULT 0,
    "grossProfit" REAL NOT NULL DEFAULT 0,
    "sgaVariable" REAL NOT NULL DEFAULT 0,
    "sgaFixed" REAL NOT NULL DEFAULT 0,
    "depreciation" REAL NOT NULL DEFAULT 0,
    "amortization" REAL NOT NULL DEFAULT 0,
    "ebitda" REAL NOT NULL DEFAULT 0,
    "operatingProfit" REAL NOT NULL DEFAULT 0,
    "interestExpense" REAL NOT NULL DEFAULT 0,
    "interestIncome" REAL NOT NULL DEFAULT 0,
    "ebt" REAL NOT NULL DEFAULT 0,
    "taxes" REAL NOT NULL DEFAULT 0,
    "netIncome" REAL NOT NULL DEFAULT 0,
    CONSTRAINT "IncomeStatement_financialStatementId_fkey" FOREIGN KEY ("financialStatementId") REFERENCES "FinancialStatement" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BalanceSheet" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "financialStatementId" TEXT NOT NULL,
    "cashAndEquivalents" REAL NOT NULL DEFAULT 0,
    "accountsReceivable" REAL NOT NULL DEFAULT 0,
    "inventory" REAL NOT NULL DEFAULT 0,
    "prepaidExpenses" REAL NOT NULL DEFAULT 0,
    "totalCurrentAssets" REAL NOT NULL DEFAULT 0,
    "grossPPE" REAL NOT NULL DEFAULT 0,
    "accumulatedDepreciation" REAL NOT NULL DEFAULT 0,
    "netPPE" REAL NOT NULL DEFAULT 0,
    "intangibleAssets" REAL NOT NULL DEFAULT 0,
    "totalNonCurrentAssets" REAL NOT NULL DEFAULT 0,
    "totalAssets" REAL NOT NULL DEFAULT 0,
    "accountsPayable" REAL NOT NULL DEFAULT 0,
    "accruedExpenses" REAL NOT NULL DEFAULT 0,
    "taxesPayable" REAL NOT NULL DEFAULT 0,
    "shortTermDebt" REAL NOT NULL DEFAULT 0,
    "deferredRevenue" REAL NOT NULL DEFAULT 0,
    "totalCurrentLiabs" REAL NOT NULL DEFAULT 0,
    "longTermDebt" REAL NOT NULL DEFAULT 0,
    "totalNonCurrentLiabs" REAL NOT NULL DEFAULT 0,
    "totalLiabilities" REAL NOT NULL DEFAULT 0,
    "retainedEarnings" REAL NOT NULL DEFAULT 0,
    "capitalStock" REAL NOT NULL DEFAULT 0,
    "totalEquity" REAL NOT NULL DEFAULT 0,
    CONSTRAINT "BalanceSheet_financialStatementId_fkey" FOREIGN KEY ("financialStatementId") REFERENCES "FinancialStatement" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CashFlowStatement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "financialStatementId" TEXT NOT NULL,
    "netIncome" REAL NOT NULL DEFAULT 0,
    "depreciationAndAmort" REAL NOT NULL DEFAULT 0,
    "changeInAR" REAL NOT NULL DEFAULT 0,
    "changeInInventory" REAL NOT NULL DEFAULT 0,
    "changeInPrepaid" REAL NOT NULL DEFAULT 0,
    "changeInAP" REAL NOT NULL DEFAULT 0,
    "changeInAccrued" REAL NOT NULL DEFAULT 0,
    "changeInTaxesPayable" REAL NOT NULL DEFAULT 0,
    "changeInDeferredRev" REAL NOT NULL DEFAULT 0,
    "cashFromOperations" REAL NOT NULL DEFAULT 0,
    "capitalExpenditures" REAL NOT NULL DEFAULT 0,
    "cashFromInvesting" REAL NOT NULL DEFAULT 0,
    "shortTermDebtIssued" REAL NOT NULL DEFAULT 0,
    "longTermDebtIssued" REAL NOT NULL DEFAULT 0,
    "equityIssued" REAL NOT NULL DEFAULT 0,
    "dividendsPaid" REAL NOT NULL DEFAULT 0,
    "cashFromFinancing" REAL NOT NULL DEFAULT 0,
    "netChangeInCash" REAL NOT NULL DEFAULT 0,
    "beginningCashBalance" REAL NOT NULL DEFAULT 0,
    "endingCashBalance" REAL NOT NULL DEFAULT 0,
    CONSTRAINT "CashFlowStatement_financialStatementId_fkey" FOREIGN KEY ("financialStatementId") REFERENCES "FinancialStatement" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ExchangeRate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "rate" REAL NOT NULL,
    "benchmarkDate" DATETIME NOT NULL,
    "lastSync" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ScenarioSnapshot" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "stateData" TEXT NOT NULL,
    "shockParams" TEXT,
    "note" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ScenarioSnapshot_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SurveyResponse" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "productName" TEXT,
    "method" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'manual',
    "respondentId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SurveyResponse_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CompetitorPrice" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "channelName" TEXT NOT NULL,
    "region" TEXT NOT NULL DEFAULT 'KR',
    "price" REAL NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "observedAt" DATETIME NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'manual',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CompetitorPrice_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TradeLine" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "market" TEXT NOT NULL DEFAULT 'domestic',
    "tier" TEXT NOT NULL DEFAULT 'B',
    "relationshipStart" DATETIME,
    "paymentTermsDays" INTEGER NOT NULL DEFAULT 30,
    "supplyPrices" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "TradeLine_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ConsumerPricePlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "scope" TEXT NOT NULL DEFAULT '{}',
    "params" TEXT NOT NULL,
    "effectiveFrom" INTEGER,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ConsumerPricePlan_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TradeTerm" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "tradeLineId" TEXT,
    "kind" TEXT NOT NULL,
    "scope" TEXT NOT NULL DEFAULT '{}',
    "params" TEXT NOT NULL,
    "settlement" TEXT NOT NULL DEFAULT 'on_invoice',
    "effectiveFrom" INTEGER,
    "recognitionLagMonths" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "TradeTerm_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "TradeTerm_tradeLineId_fkey" FOREIGN KEY ("tradeLineId") REFERENCES "TradeLine" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_FinancialStatement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "FinancialStatement_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_FinancialStatement" ("createdAt", "id", "projectId", "updatedAt", "year") SELECT "createdAt", "id", "projectId", "updatedAt", "year" FROM "FinancialStatement";
DROP TABLE "FinancialStatement";
ALTER TABLE "new_FinancialStatement" RENAME TO "FinancialStatement";
CREATE INDEX "FinancialStatement_projectId_year_idx" ON "FinancialStatement"("projectId", "year");
CREATE UNIQUE INDEX "FinancialStatement_projectId_year_month_key" ON "FinancialStatement"("projectId", "year", "month");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "IncomeStatement_financialStatementId_key" ON "IncomeStatement"("financialStatementId");

-- CreateIndex
CREATE UNIQUE INDEX "BalanceSheet_financialStatementId_key" ON "BalanceSheet"("financialStatementId");

-- CreateIndex
CREATE UNIQUE INDEX "CashFlowStatement_financialStatementId_key" ON "CashFlowStatement"("financialStatementId");

-- CreateIndex
CREATE UNIQUE INDEX "ExchangeRate_code_key" ON "ExchangeRate"("code");

-- CreateIndex
CREATE INDEX "ExchangeRate_code_idx" ON "ExchangeRate"("code");

-- CreateIndex
CREATE INDEX "ScenarioSnapshot_projectId_createdAt_idx" ON "ScenarioSnapshot"("projectId", "createdAt");

-- CreateIndex
CREATE INDEX "SurveyResponse_projectId_method_idx" ON "SurveyResponse"("projectId", "method");

-- CreateIndex
CREATE INDEX "CompetitorPrice_projectId_productName_idx" ON "CompetitorPrice"("projectId", "productName");

-- CreateIndex
CREATE INDEX "TradeLine_projectId_idx" ON "TradeLine"("projectId");

-- CreateIndex
CREATE INDEX "ConsumerPricePlan_projectId_kind_idx" ON "ConsumerPricePlan"("projectId", "kind");

-- CreateIndex
CREATE INDEX "TradeTerm_projectId_kind_idx" ON "TradeTerm"("projectId", "kind");

-- CreateIndex
CREATE INDEX "CostItem_projectId_idx" ON "CostItem"("projectId");

-- CreateIndex
CREATE INDEX "LaborItem_projectId_idx" ON "LaborItem"("projectId");

-- CreateIndex
CREATE INDEX "Product_projectId_idx" ON "Product"("projectId");

