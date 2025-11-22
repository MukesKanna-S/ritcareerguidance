import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

const DEFAULT_SKILLS = {
    "Technical Skills": [
        { name: "JavaScript/TypeScript", level: 85, trend: "up", endorsed: 12 },
        { name: "React & Next.js", level: 80, trend: "up", endorsed: 10 },
        { name: "Node.js & Express", level: 75, trend: "stable", endorsed: 8 },
        { name: "Python", level: 70, trend: "up", endorsed: 7 },
        { name: "SQL & NoSQL Databases", level: 65, trend: "up", endorsed: 6 },
        { name: "Docker & Kubernetes", level: 55, trend: "up", endorsed: 4 },
        { name: "AWS/Cloud Services", level: 60, trend: "stable", endorsed: 5 },
    ],
    "Soft Skills": [
        { name: "Communication", level: 90, trend: "up", endorsed: 15 },
        { name: "Team Collaboration", level: 85, trend: "stable", endorsed: 13 },
        { name: "Problem Solving", level: 88, trend: "up", endorsed: 14 },
        { name: "Leadership", level: 70, trend: "up", endorsed: 8 },
        { name: "Time Management", level: 75, trend: "stable", endorsed: 9 },
        { name: "Adaptability", level: 82, trend: "up", endorsed: 11 },
    ],
    "Domain Knowledge": [
        { name: "System Design", level: 72, trend: "up", endorsed: 6 },
        { name: "Agile/Scrum", level: 78, trend: "stable", endorsed: 9 },
        { name: "CI/CD Pipelines", level: 68, trend: "up", endorsed: 5 },
        { name: "API Design", level: 80, trend: "up", endorsed: 10 },
        { name: "Security Best Practices", level: 65, trend: "up", endorsed: 4 },
        { name: "Performance Optimization", level: 70, trend: "stable", endorsed: 6 },
    ]
};

const DEFAULT_RECOMMENDATIONS = [
    {
        skill: "Docker & Kubernetes",
        reason: "High demand in job market",
        resources: 8,
        impact: "high"
    },
    {
        skill: "System Design",
        reason: "Required for senior roles",
        resources: 12,
        impact: "high"
    },
    {
        skill: "Leadership",
        reason: "Career progression",
        resources: 6,
        impact: "medium"
    },
    {
        skill: "Security Best Practices",
        reason: "Industry standard requirement",
        resources: 7,
        impact: "medium"
    },
];

export async function GET() {
    try {
        const user = await requireAuth();

        // Fetch latest assessment for each category
        const categories = ["Technical Skills", "Soft Skills", "Domain Knowledge"];
        const skillCategories: any = { ...DEFAULT_SKILLS };
        let hasDbData = false;

        for (const category of categories) {
            const assessment = await prisma.assessment.findFirst({
                where: {
                    userId: user.id,
                    skillCategory: category
                },
                orderBy: {
                    completedAt: 'desc'
                }
            });

            if (assessment && assessment.scores) {
                skillCategories[category] = assessment.scores;
                hasDbData = true;
            }
        }

        // If we have DB data, we might want to generate dynamic recommendations
        // For now, we'll stick to defaults or maybe fetch from a Recommendation model if we created one
        // But the Assessment model has a 'recommendations' field too.

        let recommendations = DEFAULT_RECOMMENDATIONS;

        // Try to get recommendations from the latest assessment of any category
        const latestAssessment = await prisma.assessment.findFirst({
            where: { userId: user.id },
            orderBy: { completedAt: 'desc' }
        });

        if (latestAssessment?.recommendations) {
            // @ts-ignore
            recommendations = latestAssessment.recommendations;
        }

        return NextResponse.json({ skillCategories, recommendations });

    } catch (error) {
        console.error("Error fetching skills:", error);
        // Fallback to default data if auth fails or DB error (e.g. guest user)
        return NextResponse.json({
            skillCategories: DEFAULT_SKILLS,
            recommendations: DEFAULT_RECOMMENDATIONS
        });
    }
}
