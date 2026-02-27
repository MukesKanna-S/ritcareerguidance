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
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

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
"[project]/ritcareerguidance/auth.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auth",
    ()=>auth,
    "handlers",
    ()=>handlers,
    "signIn",
    ()=>signIn,
    "signOut",
    ()=>signOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/next-auth/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f40$auth$2f$prisma$2d$adapter$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/@auth/prisma-adapter/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2d$auth$2f$providers$2f$google$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/next-auth/providers/google.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2d$auth$2f$node_modules$2f40$auth$2f$core$2f$providers$2f$google$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/next-auth/node_modules/@auth/core/providers/google.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2d$auth$2f$providers$2f$credentials$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/next-auth/providers/credentials.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2d$auth$2f$node_modules$2f40$auth$2f$core$2f$providers$2f$credentials$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/next-auth/node_modules/@auth/core/providers/credentials.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/bcryptjs/index.js [app-route] (ecmascript)");
;
;
;
;
;
;
const { handlers, signIn, signOut, auth } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])({
    adapter: (0, __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f40$auth$2f$prisma$2d$adapter$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PrismaAdapter"])(__TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"]),
    providers: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2d$auth$2f$node_modules$2f40$auth$2f$core$2f$providers$2f$google$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET
        }),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2d$auth$2f$node_modules$2f40$auth$2f$core$2f$providers$2f$credentials$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
            name: "credentials",
            credentials: {
                email: {
                    label: "Email",
                    type: "email"
                },
                password: {
                    label: "Password",
                    type: "password"
                }
            },
            async authorize (credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }
                const user = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
                    where: {
                        email: credentials.email
                    }
                });
                if (!user || !user.password) {
                    return null;
                }
                const passwordMatch = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].compare(credentials.password, user.password);
                if (!passwordMatch) {
                    return null;
                }
                return {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    image: user.image
                };
            }
        })
    ],
    session: {
        strategy: "jwt"
    },
    pages: {
        signIn: "/login"
    },
    callbacks: {
        async jwt ({ token, user }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },
        async session ({ session, token }) {
            if (session.user) {
                session.user.id = token.id;
            }
            return session;
        }
    }
});
}),
"[project]/ritcareerguidance/lib/auth.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getCurrentUser",
    ()=>getCurrentUser,
    "requireAuth",
    ()=>requireAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/src/lib/db.ts [app-route] (ecmascript)");
;
;
async function requireAuth() {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"])();
    if (!session || !session.user?.email) {
        throw new Error("Unauthorized");
    }
    // Get full user from database
    let user = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
        where: {
            email: session.user.email
        }
    });
    // If user exists in session but not in DB (e.g. after DB reset), recreate them
    if (!user) {
        console.log("User found in session but not in DB. Recreating user:", session.user.email);
        try {
            user = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.create({
                data: {
                    email: session.user.email,
                    name: session.user.name,
                    image: session.user.image
                }
            });
        } catch (error) {
            console.error("Failed to recreate user:", error);
            throw new Error("Failed to sync user profile");
        }
    }
    return user;
}
async function getCurrentUser() {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"])();
    if (!session || !session.user?.email) {
        return null;
    }
    const user = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
        where: {
            email: session.user.email
        }
    });
    return user;
}
}),
"[project]/ritcareerguidance/app/api/analytics/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ritcareerguidance/src/lib/db.ts [app-route] (ecmascript)");
;
;
;
async function GET() {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireAuth"])();
        // 1. Fetch Counts
        const resumeCount = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].resume.count({
            where: {
                userId: user.id
            }
        });
        const coverLetterCount = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].coverLetter.count({
            where: {
                userId: user.id
            }
        });
        const applicationCount = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].application.count({
            where: {
                userId: user.id
            }
        });
        // 2. Calculate Interview Readiness (Avg Score of last 5 interviews)
        const recentInterviews = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].interviewSession.findMany({
            where: {
                userId: user.id,
                status: "completed"
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 5,
            select: {
                overallScore: true
            }
        });
        const avgScore = recentInterviews.length > 0 ? Math.round(recentInterviews.reduce((acc, curr)=>acc + (curr.overallScore || 0), 0) / recentInterviews.length) : 0;
        // 3. Fetch Skills (Latest Assessment)
        // We'll reuse the logic from skills API or just fetch the latest one here
        const latestAssessment = await __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].assessment.findFirst({
            where: {
                userId: user.id
            },
            orderBy: {
                completedAt: "desc"
            }
        });
        const skills = latestAssessment?.scores || [];
        // 4. Activity Timeline (Aggregate from different sources)
        const [interviews, resumes, applications, coverLetters, bookmarks] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].interviewSession.findMany({
                where: {
                    userId: user.id
                },
                orderBy: {
                    createdAt: "desc"
                },
                take: 3,
                select: {
                    id: true,
                    type: true,
                    createdAt: true
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].resume.findMany({
                where: {
                    userId: user.id
                },
                orderBy: {
                    createdAt: "desc"
                },
                take: 3,
                select: {
                    id: true,
                    title: true,
                    createdAt: true
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].application.findMany({
                where: {
                    userId: user.id
                },
                orderBy: {
                    createdAt: "desc"
                },
                take: 3,
                select: {
                    id: true,
                    job: {
                        select: {
                            title: true,
                            company: true
                        }
                    },
                    createdAt: true
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].coverLetter.findMany({
                where: {
                    userId: user.id
                },
                orderBy: {
                    createdAt: "desc"
                },
                take: 3,
                select: {
                    id: true,
                    jobTitle: true,
                    company: true,
                    createdAt: true
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].jobBookmark.findMany({
                where: {
                    userId: user.id
                },
                orderBy: {
                    createdAt: "desc"
                },
                take: 3,
                select: {
                    id: true,
                    job: {
                        select: {
                            title: true
                        }
                    },
                    createdAt: true
                }
            })
        ]);
        const activities = [
            ...interviews.map((i)=>({
                    action: `Completed ${i.type} interview`,
                    time: i.createdAt,
                    type: "interview"
                })),
            ...resumes.map((r)=>({
                    action: `Updated resume: ${r.title}`,
                    time: r.createdAt,
                    type: "resume"
                })),
            ...applications.map((a)=>({
                    action: `Applied to ${a.job.title} at ${a.job.company}`,
                    time: a.createdAt,
                    type: "application"
                })),
            ...coverLetters.map((c)=>({
                    action: `Generated cover letter for ${c.jobTitle} at ${c.company}`,
                    time: c.createdAt,
                    type: "cover-letter"
                })),
            ...bookmarks.map((b)=>({
                    action: `Bookmarked job: ${b.job.title}`,
                    time: b.createdAt,
                    type: "jobs"
                }))
        ].sort((a, b)=>new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 10);
        // Format time to "X hours ago" or similar
        const formattedActivities = activities.map((a)=>({
                ...a,
                time: new Date(a.time).toLocaleDateString() // Simplification for now, frontend can format better
            }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            stats: {
                resumes: resumeCount,
                coverLetters: coverLetterCount,
                applications: applicationCount,
                interviewReadiness: avgScore
            },
            skills,
            activities: formattedActivities
        });
    } catch (error) {
        console.error("Analytics Error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$ritcareerguidance$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to fetch analytics"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__baa9b33a._.js.map