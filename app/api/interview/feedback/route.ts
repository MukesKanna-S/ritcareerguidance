import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
    try {
        const user = await requireAuth();
        const { sessionId, questionIndex, userAnswer } = await req.json();

        const session = await prisma.interviewSession.findUnique({
            where: { id: sessionId },
        });

        if (!session || session.userId !== user.id) {
            return NextResponse.json({ error: "Session not found" }, { status: 404 });
        }

        const questions = session.questions as any[];
        const currentQuestion = questions[questionIndex];

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are a Technical HR AI interviewer. Analyze the user's answer.
                    Return a JSON object with exactly these keys:
                    return a JSON object with exactly these keys:
                    {
                      "score": number (0-10, grade the answer),
                      "feedback": "Constructive feedback on what was good/missing",
                      "idealAnswer": "What a solid perfect answer would look like",
                      "reply": "Your brief conversational spoken reply (1-2 sentences max) to the candidate as if talking to them directly now. Say something like 'Good point' or 'Not quite'. DO NOT say anything about moving to the next question. DO NOT say 'Let's revisit this' or imply you are about to explain the answer. Keep it purely conclusive about their attempt."
                    }`
                },
                {
                    role: "user",
                    content: `Question: ${currentQuestion.question}\nUser Answer: ${userAnswer}`
                }
            ],
            model: "llama-3.1-8b-instant",
            response_format: { type: "json_object" },
        });

        const text = completion.choices[0]?.message?.content || "{}";
        const analysis = JSON.parse(text);

        // Update session with answer and feedback
        const updatedQuestions = [...questions];
        updatedQuestions[questionIndex] = {
            ...currentQuestion,
            userAnswer,
            feedback: analysis.feedback,
            score: analysis.score,
            idealAnswer: analysis.idealAnswer
        };

        // Calculate running average score
        const answeredQuestions = updatedQuestions.filter(q => q.score !== undefined);
        const totalScore = answeredQuestions.reduce((acc, q) => acc + q.score, 0);
        const averageScore = Math.round((totalScore / answeredQuestions.length) * 10); // Scale to 100

        await prisma.interviewSession.update({
            where: { id: sessionId },
            data: {
                questions: updatedQuestions,
                overallScore: averageScore,
                // If it's the last question, mark as completed
                status: questionIndex === questions.length - 1 ? "completed" : "in-progress"
            }
        });

        return NextResponse.json(analysis);
    } catch (error) {
        console.error("Interview Feedback Error:", error);
        return NextResponse.json(
            { error: "Failed to analyze answer" },
            { status: 500 }
        );
    }
}
