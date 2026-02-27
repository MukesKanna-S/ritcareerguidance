module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/@prisma/client [external] (@prisma/client, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}),
"[project]/ritcareerguidance/src/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "disconnectDB",
    ()=>disconnectDB,
    "prisma",
    ()=>prisma,
    "testConnection",
    ()=>testConnection
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
// PrismaClient is attached to the `global` object in development to prevent
// exhausting your database connection limit.
const globalForPrisma = /*TURBOPACK member replacement*/ __turbopack_context__.g;
const prisma = globalForPrisma.prisma || new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]({
    log: ("TURBOPACK compile-time truthy", 1) ? [
        'query',
        'error',
        'warn'
    ] : "TURBOPACK unreachable"
});
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
async function testConnection() {
    try {
        await prisma.$connect();
        console.log('✅ Database connected successfully');
        return true;
    } catch (error) {
        console.error('❌ Database connection failed:', error);
        return false;
    }
}
async function disconnectDB() {
    await prisma.$disconnect();
}
}),
"[project]/ritcareerguidance/app/api/jobs/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/src/lib/db.ts [app-route] (ecmascript)");
;
;
const RAPID_API_KEY = process.env.RAPID_API_KEY;
const RAPID_API_HOST = 'jsearch.p.rapidapi.com';
async function GET(request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query') || 'Software Engineer in India';
    let externalJobs = [];
    // 1. Try fetching from JSearch API
    if (RAPID_API_KEY) {
        try {
            const response = await fetch(`https://${RAPID_API_HOST}/search?query=${encodeURIComponent(query)}&num_pages=1`, {
                headers: {
                    'X-RapidAPI-Key': RAPID_API_KEY,
                    'X-RapidAPI-Host': RAPID_API_HOST
                },
                next: {
                    revalidate: 3600
                } // Cache for 1 hour
            });
            if (response.ok) {
                const data = await response.json();
                if (data.data) {
                    externalJobs = data.data.map((job)=>({
                            id: job.job_id,
                            title: job.job_title,
                            company: job.employer_name,
                            location: job.job_city ? `${job.job_city}, ${job.job_country}` : job.job_country,
                            type: job.job_employment_type || 'Full-time',
                            salary: job.job_min_salary && job.job_max_salary ? `₹${(job.job_min_salary / 1000).toFixed(1)}k - ₹${(job.job_max_salary / 1000).toFixed(1)}k` // Assuming generic currency for now, JSearch usually gives USD
                             : "Competitive",
                            posted: "Recently",
                            match: Math.floor(Math.random() * (98 - 85 + 1) + 85),
                            tags: [
                                job.job_job_title,
                                ...Object.keys(job.job_highlights || {})
                            ].slice(0, 3),
                            description: job.job_description,
                            link: job.job_apply_link
                        }));
                }
            }
        } catch (error) {
            console.error("JSearch API failed:", error);
        }
    }
    // 2. Fetch from Local Database (Fallback or Mix)
    try {
        // Check if DB is accessible before querying
        // We use a simple query or just proceed with try-catch
        const dbJobs = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].job.findMany({
            where: {
                isActive: true
            },
            orderBy: {
                postedAt: 'desc'
            }
        });
        const formattedDbJobs = dbJobs.map((job)=>({
                id: job.id,
                title: job.title,
                company: job.company,
                location: job.location,
                type: job.type,
                salary: job.salaryMin && job.salaryMax ? `₹${(job.salaryMin / 100000).toFixed(1)}L - ₹${(job.salaryMax / 100000).toFixed(1)}L` : "Competitive",
                posted: getTimeAgo(job.postedAt),
                match: Math.floor(Math.random() * (98 - 85 + 1) + 85),
                tags: job.tags,
                description: job.description,
                link: job.sourceUrl,
                isScraped: job.isScraped
            }));
        // Combine results (External first, then DB)
        const allJobs = [
            ...externalJobs,
            ...formattedDbJobs
        ];
        return __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(allJobs);
    } catch (error) {
        console.error('Error fetching jobs from DB:', error);
        // If DB fails but we have external jobs, return those
        if (externalJobs.length > 0) return __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(externalJobs);
        // If both fail, return empty array instead of 500 to avoid crashing UI
        return __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json([]);
    }
}
function getTimeAgo(date) {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__be76eca0._.js.map