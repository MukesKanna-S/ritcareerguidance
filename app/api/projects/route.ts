import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

export async function GET(req: Request) {
    try {
        const user = await requireAuth();

        const projects = await prisma.project.findMany({
            include: {
                user: {
                    select: {
                        name: true,
                        image: true
                    }
                },
                reviews: {
                    include: {
                        reviewer: {
                            select: {
                                name: true,
                                image: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            },
            take: 50
        });

        return NextResponse.json(projects);
    } catch (error) {
        console.error("Projects Fetch Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch projects" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const user = await requireAuth();
        const { title, description, repoUrl, demoUrl, tags } = await req.json();

        if (!title || !description) {
            return NextResponse.json(
                { error: "Title and description are required" },
                { status: 400 }
            );
        }

        const project = await prisma.project.create({
            data: {
                userId: user.id,
                title,
                description,
                repoUrl,
                demoUrl,
                tags: tags || []
            },
            include: {
                user: {
                    select: {
                        name: true,
                        image: true
                    }
                }
            }
        });

        return NextResponse.json(project);
    } catch (error) {
        console.error("Project Create Error:", error);
        return NextResponse.json(
            { error: "Failed to create project" },
            { status: 500 }
        );
    }
}
