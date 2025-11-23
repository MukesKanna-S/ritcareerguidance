import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Checking jobs in database...');
    try {
        const count = await prisma.job.count();
        console.log(`Total jobs found: ${count}`);

        const jobs = await prisma.job.findMany({
            take: 5,
            select: {
                id: true,
                title: true,
                company: true,
                isActive: true,
                postedAt: true
            }
        });
        console.log('Sample jobs:', JSON.stringify(jobs, null, 2));
        console.log(`FINAL COUNT: ${count} jobs found in database.`);
    } catch (error) {
        console.error('Error querying jobs:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
