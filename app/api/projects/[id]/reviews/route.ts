import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const user = await requireAuth();
        const { rating, comment } = await req.json();
        const projectId = id;

        if (!rating || !comment) {
            return NextResponse.json(
                { error: "Rating and comment are required" },
                { status: 400 }
            );
        }

        if (rating < 1 || rating > 5) {
            return NextResponse.json(
                { error: "Rating must be between 1 and 5" },
                { status: 400 }
            );
        }

        // Check if project exists
        const project = await prisma.project.findUnique({
            where: { id: projectId }
        });

        if (!project) {
            return NextResponse.json(
                { error: "Project not found" },
                { status: 404 }
            );
        }

        // Prevent self-review
        if (project.userId === user.id) {
            return NextResponse.json(
                { error: "You cannot review your own project" },
                { status: 400 }
            );
        }

        const review = await prisma.projectReview.create({
            data: {
                projectId,
                reviewerId: user.id,
                rating,
                comment
            },
            include: {
                reviewer: {
                    select: {
                        name: true,
                        image: true
                    }
                }
            }
        });

        return NextResponse.json(review);
    } catch (error) {
        console.error("Review Create Error:", error);
        return NextResponse.json(
            { error: "Failed to create review" },
            { status: 500 }
        );
    }
}
