import { defineConfig } from "prisma/config";
import path from "node:path";

const dbPath = path.resolve(process.cwd(), "prisma", "dev.db");
// Compose passes DATABASE_URL via env_file; fall back to the standard path.
const dbUrl = process.env.DATABASE_URL ?? `file:${dbPath}`;

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: dbUrl,
  },
  migrations: {
    seed: "bun prisma/seed.ts",
  },
});
