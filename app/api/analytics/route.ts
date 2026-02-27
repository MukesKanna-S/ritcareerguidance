import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

export async function GET() {
    try {
        const user = await requireAuth();

        // 1. Fetch Counts
        const resumeCount = await prisma.resume.count({ where: { userId: user.id } });
        const coverLetterCount = await prisma.coverLetter.count({ where: { userId: user.id } });
        const applicationCount = await prisma.application.count({ where: { userId: user.id } });

        // 2. Calculate Interview Readiness (Avg Score of last 5 interviews)
        const recentInterviews = await prisma.interviewSession.findMany({
            where: { userId: user.id, status: "completed" },
            orderBy: { createdAt: "desc" },
            take: 5,
            select: { overallScore: true }
        });

        const avgScore = recentInterviews.length > 0
            ? Math.round(recentInterviews.reduce((acc, curr) => acc + (curr.overallScore || 0), 0) / recentInterviews.length)
            : 0;

        // 3. Fetch Skills (Latest Assessment)
        // We'll reuse the logic from skills API or just fetch the latest one here
        const latestAssessment = await prisma.assessment.findFirst({
            where: { userId: user.id },
            orderBy: { completedAt: "desc" }
        });

        const skills = latestAssessment?.scores || [];

        // 4. Activity Timeline (Aggregate from different sources)
        const [interviews, resumes, applications, coverLetters, bookmarks] = await Promise.all([
            prisma.interviewSession.findMany({
                where: { userId: user.id },
                orderBy: { createdAt: "desc" },
                take: 3,
                select: { id: true, type: true, createdAt: true }
            }),
            prisma.resume.findMany({
                where: { userId: user.id },
                orderBy: { createdAt: "desc" },
                take: 3,
                select: { id: true, title: true, createdAt: true }
            }),
            prisma.application.findMany({
                where: { userId: user.id },
                orderBy: { createdAt: "desc" },
                take: 3,
                select: { id: true, job: { select: { title: true, company: true } }, createdAt: true }
            }),
            prisma.coverLetter.findMany({
                where: { userId: user.id },
                orderBy: { createdAt: "desc" },
                take: 3,
                select: { id: true, jobTitle: true, company: true, createdAt: true }
            }),
            prisma.jobBookmark.findMany({
                where: { userId: user.id },
                orderBy: { createdAt: "desc" },
                take: 3,
                select: { id: true, job: { select: { title: true } }, createdAt: true }
            })
        ]);

        const activities = [
            ...interviews.map(i => ({
                action: `Completed ${i.type} interview`,
                time: i.createdAt,
                type: "interview"
            })),
            ...resumes.map(r => ({
                action: `Updated resume: ${r.title}`,
                time: r.createdAt,
                type: "resume"
            })),
            ...applications.map(a => ({
                action: `Applied to ${a.job.title} at ${a.job.company}`,
                time: a.createdAt,
                type: "application"
            })),
            ...coverLetters.map(c => ({
                action: `Generated cover letter for ${c.jobTitle} at ${c.company}`,
                time: c.createdAt,
                type: "cover-letter"
            })),
            ...bookmarks.map(b => ({
                action: `Bookmarked job: ${b.job.title}`,
                time: b.createdAt,
                type: "jobs"
            }))
        ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 10);

        // Format time to "X hours ago" or similar
        const formattedActivities = activities.map(a => ({
            ...a,
            time: new Date(a.time).toLocaleDateString() // Simplification for now, frontend can format better
        }));

        return NextResponse.json({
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
        return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
    }
}
