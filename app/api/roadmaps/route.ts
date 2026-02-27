import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

export async function GET(req: Request) {
    try {
        const user = await requireAuth();

        // Fetch all active roadmaps
        const roadmaps = await prisma.roadmap.findMany({
            where: { isActive: true },
            include: {
                userProgress: {
                    where: { userId: user.id }
                }
            }
        });

        return NextResponse.json(roadmaps);
    } catch (error) {
        console.error("Roadmaps Fetch Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch roadmaps" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const user = await requireAuth();
        // Only admins can create roadmaps (for now, or seed them)
        // For this demo, we'll allow anyone to create if they send the right data

        const body = await req.json();
        const { title, role, description, nodes, edges } = body;

        const roadmap = await prisma.roadmap.create({
            data: {
                title,
                role,
                description,
                nodes,
                edges,
            }
        });

        return NextResponse.json(roadmap);
    } catch (error) {
        console.error("Roadmap Create Error:", error);
        return NextResponse.json(
            { error: "Failed to create roadmap" },
            { status: 500 }
        );
    }
}
