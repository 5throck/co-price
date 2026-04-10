import { PrismaClient } from '../src/generated/prisma';

async function verifyDeletion() {
  const prisma = new PrismaClient();
  console.log('--- STARTING DELETION VERIFICATION ---');

  try {
    // 1. Create a transient company & project to avoid messing with user data
    const company = await prisma.company.create({
      data: {
        name: 'DELETION_TEST_CO',
        industry: 'TEST',
        userId: 'cmnowtljl00003r1ybt6wxy7k' // Use an existing user ID if possible, or just link to one
      }
    });

    const project = await prisma.project.create({
      data: {
        companyId: company.id,
        name: 'TEST_DELETE_ME',
        industry: 'TEST',
        stateData: JSON.stringify({ version: '1.0' })
      }
    });

    console.log(`Created Project: ${project.id}`);

    // 2. Add some "associated data"
    const product = await prisma.product.create({
      data: {
        projectId: project.id,
        name: 'TEST_PRODUCT',
        fixedBOM: '[]',
        variableBOM: '[]',
        channels: '[]'
      }
    });
    console.log(`Created Associated Product: ${product.id}`);

    // 3. Delete the Project
    console.log(`Deleting Project: ${project.id}...`);
    await prisma.project.delete({ where: { id: project.id } });

    // 4. Verify cascade
    const foundProject = await prisma.project.findUnique({ where: { id: project.id } });
    const foundProduct = await prisma.product.findUnique({ where: { id: product.id } });

    if (!foundProject && !foundProduct) {
      console.log('SUCCESS: Project and all associated products were deleted via cascade.');
    } else {
      console.error('FAILURE: Cascades did not work as expected.', { foundProject, foundProduct });
    }

    // Cleanup Co
    await prisma.company.delete({ where: { id: company.id } });

  } catch (error) {
    console.error('Verification script failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

verifyDeletion();
