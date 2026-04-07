import { PrismaClient } from '../src/generated/prisma';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';

const dbPath = path.resolve(process.cwd(), "prisma", "dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  const superPassword = await bcrypt.hash('price', 10);
  const testPassword = await bcrypt.hash('test', 10);

  // 1. Initial Admin
  await prisma.user.upsert({
    where: { email: 'super@sim.net' },
    update: {
      password: superPassword,
      role: 'ADMIN',
      status: 'APPROVED',
      mustChangePassword: true,
    },
    create: {
      email: 'super@sim.net',
      password: superPassword,
      name: 'Super Admin',
      role: 'ADMIN',
      status: 'APPROVED',
      mustChangePassword: true,
    },
  });

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
