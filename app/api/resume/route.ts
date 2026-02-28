import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { requireAuth } from "@/lib/auth";

export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        const resume = await prisma.resume.findFirst({
            where: { userId: user.id },
            orderBy: { updatedAt: 'desc' }
        });

        if (!resume) {
            return NextResponse.json(null);
        }

        return NextResponse.json(resume);
    } catch (error: any) {
        console.error("Error fetching resume:", error);
        return NextResponse.json({ error: "Failed to fetch resume" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();
        const body = await request.json();

        const { personalInfo, experiences, educations, skills } = body;

        let resume = await prisma.resume.findFirst({
            where: { userId: user.id },
            orderBy: { updatedAt: 'desc' }
        });

        const skillsArray = typeof skills === 'string' ? skills.split(',').map(s => s.trim()) : skills;

        if (resume) {
            resume = await prisma.resume.update({
                where: { id: resume.id },
                data: {
                    personalInfo,
                    experiences,
                    educations,
                    skills: skillsArray,
                }
            });
        } else {
            resume = await prisma.resume.create({
                data: {
                    userId: user.id,
                    personalInfo,
                    experiences,
                    educations,
                    skills: skillsArray,
                    title: "My Resume",
                }
            });
        }

        return NextResponse.json({ success: true, resume });
    } catch (error: any) {
        console.error("Error saving resume:", error);
        return NextResponse.json({ error: "Failed to save resume" }, { status: 500 });
    }
}
