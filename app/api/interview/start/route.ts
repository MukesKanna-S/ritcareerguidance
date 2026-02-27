import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
    try {
        const user = await requireAuth();
        const { role, type, mode } = await req.json();

        if (!role || !type) {
            return NextResponse.json(
                { error: "Role and type are required" },
                { status: 400 }
            );
        }

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

        const prompt = `
      Generate 5 interview questions for a ${role} position.
      The interview type is: ${type} (Technical/Behavioral).
      
      Return a JSON array of objects with this structure:
      [
        {
          "question": "The question text",
          "difficulty": "Easy/Medium/Hard"
        }
      ]
      Do not include markdown.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
        const questions = JSON.parse(jsonString);

        const session = await prisma.interviewSession.create({
            data: {
                userId: user.id,
                role,
                type,
                questions: questions,
                status: "in-progress",
            },
        });

        return NextResponse.json(session);
    } catch (error) {
        console.error("Interview Start Error:", error);
        return NextResponse.json(
            { error: "Failed to start interview" },
            { status: 500 }
        );
    }
}
