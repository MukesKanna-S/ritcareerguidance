import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DATABASE_URL
        }
    },
    log: ['query', 'info', 'warn', 'error'],
});

async function main() {
    console.log('Testing database connection...');
    console.log('URL:', process.env.DATABASE_URL?.replace(/:[^:]*@/, ':****@')); // Hide password

    try {
        await prisma.$connect();
        console.log('✅ Connection successful!');

        const userCount = await prisma.user.count();
        console.log(`Found ${userCount} users.`);

        const jobCount = await prisma.job.count();
        console.log(`Found ${jobCount} jobs.`);

    } catch (error) {
        console.error('❌ Connection failed:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
