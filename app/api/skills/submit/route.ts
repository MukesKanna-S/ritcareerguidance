import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/src/lib/db';
import { requireAuth } from '@/lib/auth';
import { z } from 'zod';

const submitSchema = z.object({
    skillCategory: z.string(),
    questions: z.array(z.any()),
    answers: z.record(z.any()),
    scores: z.array(z.any()),
    recommendations: z.array(z.any()).optional(),
});

export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();
        const body = await request.json();

        const validated = submitSchema.parse(body);

        const assessment = await prisma.assessment.create({
            data: {
                userId: user.id,
                skillCategory: validated.skillCategory,
                questions: validated.questions,
                answers: validated.answers,
                scores: validated.scores,
                recommendations: validated.recommendations,
            }
        });

        return NextResponse.json({ success: true, assessment });

    } catch (error: any) {
        console.error("Error submitting assessment:", error);
        return NextResponse.json(
            { error: error.message || "Failed to submit assessment" },
            { status: 500 }
        );
    }
}
