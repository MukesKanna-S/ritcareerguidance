// Quick script to populate your database with sample data
// Run this with: node scripts/populate-sample-data.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('🚀 Starting data population...\n');

    // 1. Add sample news feeds
    console.log('📰 Adding sample news feeds...');
    const feeds = await prisma.feedItem.createMany({
        data: [
            {
                title: 'React 19 Released with New Features',
                summary: 'React 19 brings exciting updates including the new compiler, improved server components, and better performance optimizations for modern web apps.',
                url: 'https://react.dev/blog/2024/12/05/react-19',
                source: 'React Blog',
                category: 'Frontend',
                publishedAt: new Date('2024-12-05'),
            },
            {
                title: 'Next.js 15 - Turbopack is Now Stable',
                summary: 'Next.js 15 ships with stable Turbopack, bringing incredible build speeds and better developer experience to React applications.',
                url: 'https://nextjs.org/blog/next-15',
                source: 'Next.js Blog',
                category: 'Frontend',
                publishedAt: new Date('2024-11-28'),
            },
            {
                title: 'TypeScript 5.6 Released',
                summary: 'The latest TypeScript version includes better type inference, improved error messages, and new utility types for developers.',
                url: 'https://devblogs.microsoft.com/typescript/announcing-typescript-5-6/',
                source: 'TypeScript Blog',
                category: 'Frontend',
                publishedAt: new Date('2024-11-20'),
            },
            {
                title: 'Node.js Performance Best Practices 2024',
                summary: 'Learn the latest techniques to optimize your Node.js applications for maximum performance and scalability in production.',
                url: 'https://nodejs.org/en/docs/guides/simple-profiling',
                source: 'Node.js Docs',
                category: 'Backend',
                publishedAt: new Date('2024-11-15'),
            },
            {
                title: 'Prisma 6.0 - Better Type Safety',
                summary: 'Prisma 6 introduces enhanced type safety, improved query performance, and better support for edge runtimes.',
                url: 'https://www.prisma.io/blog',
                source: 'Prisma Blog',
                category: 'Backend',
                publishedAt: new Date('2024-11-10'),
            },
        ],
        skipDuplicates: true,
    });
    console.log(`✅ Added ${feeds.count} news items\n`);

    // 2. Add sample jobs
    console.log('💼 Adding sample job postings...');
    const jobs = await prisma.job.createMany({
        data: [
            {
                title: 'Frontend Developer - React',
                company: 'Tech Startup India',
                location: 'Bangalore, India',
                type: 'Full-time',
                salaryMin: 800000,
                salaryMax: 1500000,
                description: 'We are looking for a passionate React developer to join our growing team.',
                requirements: 'React, TypeScript, Next.js, 2+ years experience',
                tags: ['React', 'TypeScript', 'Next.js', 'Frontend'],
                sourceUrl: 'https://www.naukri.com/job-listings',
                externalId: 'job-react-001',
                isScraped: true,
                postedAt: new Date(),
            },
            {
                title: 'Full Stack Developer',
                company: 'E-commerce Giant',
                location: 'Remote',
                type: 'Full-time',
                salaryMin: 1200000,
                salaryMax: 2000000,
                description: 'Join our team to build scalable e-commerce solutions using modern tech stack.',
                requirements: 'Node.js, React, PostgreSQL, 3+ years experience',
                tags: ['Node.js', 'React', 'PostgreSQL', 'Full Stack'],
                sourceUrl: 'https://remoteok.com',
                externalId: 'job-fullstack-002',
                isScraped: true,
                postedAt: new Date(),
            },
            {
                title: 'Backend Engineer - Node.js',
                company: 'Fintech Solutions',
                location: 'Mumbai, India',
                type: 'Full-time',
                salaryMin: 1000000,
                salaryMax: 1800000,
                description: 'Build robust backend systems for financial applications.',
                requirements: 'Node.js, Express, MongoDB, Microservices',
                tags: ['Node.js', 'Express', 'MongoDB', 'Backend'],
                sourceUrl: 'https://www.linkedin.com/jobs',
                externalId: 'job-backend-003',
                isScraped: true,
                postedAt: new Date(),
            },
        ],
        skipDuplicates: true,
    });
    console.log(`✅ Added ${jobs.count} job postings\n`);

    console.log('🎉 All done! Your database now has sample data.\n');
    console.log('👉 Next steps:');
    console.log('   1. Start your dev server: npm run dev');
    console.log('   2. Go to http://localhost:3000/dashboard');
    console.log('   3. See the "Daily Tech Pulse" section with real news!');
    console.log('   4. Go to /jobs and see "Aggregated" job badges!\n');
}

main()
    .catch((e) => {
        console.error('❌ Error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
