// @version 1.0.0
import { PrismaClient } from '../src/generated/prisma';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), "prisma", "dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    const deleted = await prisma.user.delete({
      where: { email: 'test' },
    });
    console.log('Successfully deleted test user:', deleted.email);
  } catch (e) {
    console.log('Test user was not found or already deleted.');
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
