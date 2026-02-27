import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/src/lib/db";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
    try {
        const user = await requireAuth();
        const { jobDescription, resumeText } = await req.json();

        if (!jobDescription || !resumeText) {
            return NextResponse.json(
                { error: "Job description and resume text are required" },
                { status: 400 }
            );
        }

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

        const prompt = `
      You are an expert ATS (Applicant Tracking System) scanner. 
      Analyze the following Resume against the Job Description.
      
      Job Description:
      ${jobDescription}
      
      Resume:
      ${resumeText}
      
      Provide a JSON response with the following structure:
      {
        "matchScore": number (0-100),
        "missingKeywords": string[],
        "strengths": string[],
        "improvements": string[]
      }
      
      Do not include any markdown formatting or explanations, just the raw JSON.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown code blocks
        const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
        const analysis = JSON.parse(jsonString);

        // Save scan to database
        await prisma.resumeScan.create({
            data: {
                userId: user.id,
                jobDescription,
                resumeText,
                matchScore: analysis.matchScore,
                feedback: analysis,
            },
        });

        return NextResponse.json(analysis);
    } catch (error) {
        console.error("ATS Scan Error:", error);
        return NextResponse.json(
            { error: "Failed to analyze resume" },
            { status: 500 }
        );
    }
}
