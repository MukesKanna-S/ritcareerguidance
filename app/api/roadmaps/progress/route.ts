import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

export async function POST(req: Request) {
    try {
        const user = await requireAuth();
        const { roadmapId, nodeId, resources } = await req.json();

        if (!roadmapId || !nodeId || !resources) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Calculate node completion status
        const totalResources = resources.length;
        const completedResources = resources.filter((r: any) => r.completed).length;
        const isNodeCompleted = totalResources > 0 && totalResources === completedResources;
        const nodeStatus = isNodeCompleted ? "completed" : (completedResources > 0 ? "in-progress" : "not-started");

        // Find existing progress or create new
        let progress = await prisma.userRoadmapProgress.findUnique({
            where: {
                userId_roadmapId: {
                    userId: user.id,
                    roadmapId: roadmapId
                }
            }
        });

        if (!progress) {
            progress = await prisma.userRoadmapProgress.create({
                data: {
                    userId: user.id,
                    roadmapId: roadmapId,
                    completedNodes: [],
                    status: "in-progress"
                }
            });
        }

        // Update completedNodes array
        let updatedCompletedNodes = [...progress.completedNodes];
        if (isNodeCompleted) {
            if (!updatedCompletedNodes.includes(nodeId)) {
                updatedCompletedNodes.push(nodeId);
            }
        } else {
            updatedCompletedNodes = updatedCompletedNodes.filter(id => id !== nodeId);
        }

        // Update the progress record
        // Note: We might want to store per-node resource progress in a JSON field or separate table
        // For now, we'll assume the frontend sends the full state and we just track completed nodes for locking logic
        // To persist resource state, we should add a `nodeProgress` JSON field to UserRoadmapProgress

        // Let's check if we need to add a field to schema or if we can use a workaround
        // The current schema has `completedNodes String[]`. 
        // We need to store resource-level progress. 
        // I'll add a `nodeProgress` Json field to UserRoadmapProgress in the next step if needed, 
        // but for now I'll just return the calculated status so frontend updates.
        // Wait, if I don't store resource state, a refresh will lose it.

        // Update the progress record
        // We store the detailed resource progress in the nodeProgress JSON field
        const currentNodeProgress = ((progress as any).nodeProgress) || {};
        currentNodeProgress[nodeId] = resources;

        // Ensure we don't lose existing data
        const dataToUpdate = {
            completedNodes: updatedCompletedNodes,
            nodeProgress: currentNodeProgress
        };

        console.log("Updating progress for user:", user.id, "Node:", nodeId, "Status:", nodeStatus);

        await prisma.userRoadmapProgress.update({
            where: { id: progress.id },
            data: dataToUpdate
        });

        return NextResponse.json({
            status: nodeStatus,
            completedNodes: updatedCompletedNodes
        });

    } catch (error) {
        console.error("Progress Update Error:", error);
        return NextResponse.json(
            { error: "Failed to update progress" },
            { status: 500 }
        );
    }
}
