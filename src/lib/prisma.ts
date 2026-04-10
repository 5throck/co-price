import { PrismaClient } from "@/generated/prisma";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import Database from "better-sqlite3";
import path from "path";

const dbPath = path.resolve(process.cwd(), "prisma", "dev.db");

const globalForPrisma = global as unknown as { prisma: PrismaClient };

function createPrismaClient() {
  const sqlite = new Database(dbPath);
  sqlite.pragma("foreign_keys = ON");
  const adapter = new PrismaBetterSqlite3(sqlite);
  return new PrismaClient({ 
    adapter,
    datasources: { db: { url: `file:${dbPath}` } }
  });
}

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
