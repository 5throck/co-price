const { PrismaClient } = require('../src/generated/prisma');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const path = require('path');

try {
    const dbPath = path.resolve(process.cwd(), 'prisma', 'dev.db');
    // In Prisma 7, it's a factory!
    const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
    
    const client = new PrismaClient({
        adapter
    });
    console.log('Success: Constructor works');
    
    // Test if it actually connects
    client.$connect().then(() => {
        console.log('Success: Connected');
        process.exit(0);
    }).catch(e => {
        console.log('Connect Error:', e.message);
        process.exit(1);
    });
} catch (e) {
    console.log('Constructor Error:', e.message);
    process.exit(1);
}
