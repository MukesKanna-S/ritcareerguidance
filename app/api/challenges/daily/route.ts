import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

export async function GET(req: Request) {
    try {
        const user = await requireAuth();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Get today's challenge
        let challenge = await prisma.dailyChallenge.findUnique({
            where: { date: today },
            include: {
                userAttempts: {
                    where: { userId: user.id }
                }
            }
        });

        // If no challenge exists for today, create one (mock data for now)
        if (!challenge) {
            const mockChallenges = [
                {
                    topic: "React Hooks",
                    question: "Which React Hook would you use to perform side effects in a functional component?",
                    options: ["useState", "useEffect", "useContext", "useReducer"],
                    correctAnswer: 1,
                    explanation: "useEffect is the Hook designed for side effects like data fetching, subscriptions, or manually changing the DOM.",
                    xp: 10
                },
                {
                    topic: "JavaScript ES6",
                    question: "What does the spread operator (...) do in JavaScript?",
                    options: ["Deletes elements", "Expands iterables", "Creates loops", "Defines functions"],
                    correctAnswer: 1,
                    explanation: "The spread operator expands iterables like arrays or objects into individual elements.",
                    xp: 10
                },
                {
                    topic: "CSS Flexbox",
                    question: "Which CSS property is used to align items along the cross axis in Flexbox?",
                    options: ["justify-content", "align-items", "flex-direction", "flex-wrap"],
                    correctAnswer: 1,
                    explanation: "align-items controls alignment along the cross axis (perpendicular to the main axis).",
                    xp: 10
                }
            ];

            const randomChallenge = mockChallenges[Math.floor(Math.random() * mockChallenges.length)];

            challenge = await prisma.dailyChallenge.create({
                data: {
                    date: today,
                    ...randomChallenge
                },
                include: {
                    userAttempts: {
                        where: { userId: user.id }
                    }
                }
            });
        }

        // Get user XP data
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

        return NextResponse.json({
            challenge,
            userXP,
            hasAttempted: challenge.userAttempts.length > 0
        });
    } catch (error) {
        console.error("Daily Challenge Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch challenge" },
            { status: 500 }
        );
    }
}
