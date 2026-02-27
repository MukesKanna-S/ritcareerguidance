import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

export async function POST(req: Request) {
    try {
        const user = await requireAuth();
        const { challengeId, selectedAnswer } = await req.json();

        const challenge = await prisma.dailyChallenge.findUnique({
            where: { id: challengeId }
        });

        if (!challenge) {
            return NextResponse.json({ error: "Challenge not found" }, { status: 404 });
        }

        // Check if already attempted
        const existingAttempt = await prisma.userChallengeAttempt.findUnique({
            where: {
                userId_challengeId: {
                    userId: user.id,
                    challengeId
                }
            }
        });

        if (existingAttempt) {
            return NextResponse.json({ error: "Already attempted today" }, { status: 400 });
        }

        const isCorrect = selectedAnswer === challenge.correctAnswer;

        // Create attempt
        await prisma.userChallengeAttempt.create({
            data: {
                userId: user.id,
                challengeId,
                isCorrect
            }
        });

        // Update user XP
        let userXP = await prisma.userXP.findUnique({
            where: { userId: user.id }
        });

        if (!userXP) {
            userXP = await prisma.userXP.create({
                data: {
                    userId: user.id,
                    totalXP: 0,
                    streak: 0,
                    lastActive: new Date()
                }
            });
        }

        const today = new Date();
        const lastActive = new Date(userXP.lastActive);
        const daysDiff = Math.floor((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

        let newStreak = userXP.streak;
        if (daysDiff === 1) {
            newStreak += 1; // Continue streak
        } else if (daysDiff > 1) {
            newStreak = 1; // Reset streak
        }

        const xpGained = isCorrect ? challenge.xp : Math.floor(challenge.xp / 2);

        const updatedXP = await prisma.userXP.update({
            where: { userId: user.id },
            data: {
                totalXP: userXP.totalXP + xpGained,
                streak: newStreak,
                lastActive: today
            }
        });

        return NextResponse.json({
            isCorrect,
            correctAnswer: challenge.correctAnswer,
            explanation: challenge.explanation,
            xpGained,
            userXP: updatedXP
        });
    } catch (error) {
        console.error("Challenge Submit Error:", error);
        return NextResponse.json(
            { error: "Failed to submit answer" },
            { status: 500 }
        );
    }
}
