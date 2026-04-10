const path = require('path');
const { PrismaClient } = require('../src/generated/prisma');
try {
    const client = new PrismaClient({
        datasourceUrl: 'file:./dev.db',
        adapter: { provider: 'sqlite', adapterName: 'test' } // dummy
    });
    console.log('Success: datasourceUrl accepted');
} catch (e) {
    console.log('Error:', e.message);
}
