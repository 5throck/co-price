import { PrismaClient } from "@/generated/prisma";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import Database from "better-sqlite3";
import path from "path";

const defaultDbPath = path.resolve(process.cwd(), "prisma", "dev.db");
const dbPath = process.env.DATABASE_URL?.startsWith('file:') 
  ? process.env.DATABASE_URL.replace('file:', '') 
  : defaultDbPath;

const globalForPrisma = global as unknown as { prisma: PrismaClient };

function createPrismaClient() {
  const adapter = new PrismaBetterSqlite3({ 
    url: `file:${dbPath}` 
  });
  
  return new PrismaClient({ 
    adapter
  });
}

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
