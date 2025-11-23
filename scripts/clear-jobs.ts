import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Clearing all jobs from database...');
    try {
        const deleteResult = await prisma.job.deleteMany({});
        console.log(`Deleted ${deleteResult.count} jobs.`);

        const count = await prisma.job.count();
        console.log(`Remaining jobs: ${count}`);
    } catch (error) {
        console.error('Error deleting jobs:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
