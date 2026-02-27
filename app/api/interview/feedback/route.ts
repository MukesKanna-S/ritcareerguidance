import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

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

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

        const prompt = `
      Question: ${currentQuestion.question}
      User Answer: ${userAnswer}
      
      Analyze the answer and provide feedback.
      Return JSON:
      {
        "score": number (0-10),
        "feedback": "Constructive feedback text",
        "idealAnswer": "What a perfect answer would look like"
      }
      Do not include markdown.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
        const analysis = JSON.parse(jsonString);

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
