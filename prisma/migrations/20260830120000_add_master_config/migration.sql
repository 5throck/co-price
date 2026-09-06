-- Admin master data: editable industry defaults (key-value JSON).
CREATE TABLE "MasterConfig" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" DATETIME NOT NULL
);

CREATE UNIQUE INDEX "MasterConfig_key_key" ON "MasterConfig"("key");
