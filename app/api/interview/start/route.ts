import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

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

    let prompt = "";

    if (mode === 'mcq') {
      prompt = `
              Generate 5 multiple-choice interview questions for a ${role} position.
              The interview type is: ${type} (Technical/Behavioral).
              
              Return a JSON object with this exact structure:
              {
                "questions": [
                  {
                    "question": "The question text",
                    "options": ["Option A", "Option B", "Option C", "Option D"],
                    "correct": 0
                  }
                ]
              }
            `;
    } else {
      prompt = `
              Generate 5 concise interview questions for a ${role} position.
              The interview type is: ${type} (Technical/Behavioral).
              Act as a Technical HR. Keep questions very short (no more than 2 sentences).
              Do not ask for long stories or experiences. Ask for definitions, specific technical concepts, or brief scenarios (2-3 lines expected answer).
              
              Return a JSON object with this exact structure:
              {
                "questions": [
                  {
                    "question": "The short question text",
                    "difficulty": "Easy/Medium/Hard"
                  }
                ]
              }
            `;
    }

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.1-8b-instant",
      response_format: { type: "json_object" },
    });

    const text = completion.choices[0]?.message?.content || "{}";
    const parsedData = JSON.parse(text);
    // Force exactly 5 questions no matter what the LLM hallucinates
    const questions = parsedData.questions.slice(0, 5);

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
