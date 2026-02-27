import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { auth } from '@/auth';
import { z } from 'zod';

const generateCoverLetterSchema = z.object({
  company: z.string().min(1),
  position: z.string().min(1),
  jobDesc: z.string().optional(),
  keySkills: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Use session directly instead of database lookup
    const session = await auth();

    if (!session || !session.user) {
      return NextResponse.json(
        { error: "Please sign in to generate cover letters" },
        { status: 401 }
      );
    }

    const userName = session.user.name || "Candidate";
    const body = await request.json();
    const validated = generateCoverLetterSchema.parse(body);

    // Initialize Gemini AI
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

    // Create a detailed prompt for the cover letter
    const prompt = `You are a professional career coach helping to write a compelling cover letter.

User Information:
- Name: ${userName}
- Position applying for: ${validated.position}
- Company: ${validated.company}
${validated.jobDesc ? `- Job Description: ${validated.jobDesc}` : ''}
${validated.keySkills ? `- Key Skills to highlight: ${validated.keySkills}` : ''}

IMPORTANT INSTRUCTIONS:
- DO NOT use any placeholders like [Your Address], [Phone Number], [Email], [Hiring Manager Name], etc.
- Start with "Dear Hiring Manager," or "Dear Sir/Madam,"
- DO NOT include contact information, addresses, or phone numbers
- The letter should be ready to send immediately without any edits
- Focus only on the body content of the cover letter
- End with "Sincerely," followed by ${userName}

Please write a professional, personalized cover letter that:
1. Starts with "Dear Hiring Manager," (no placeholders)
2. Has a strong opening paragraph showing genuine interest in the ${validated.position} role at ${validated.company}
3. Highlights relevant skills and experiences that match the job requirements
4. Demonstrates knowledge of the company (if job description is provided)
5. Shows enthusiasm and cultural fit
6. Has a confident closing statement
7. Is concise (3-4 paragraphs total)
8. Uses a professional but warm tone
9. Ends with "Sincerely," followed by ${userName}

Format the letter as plain text without any markdown formatting. Make it ready to copy and send immediately.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const coverLetter = response.text();

    return NextResponse.json({
      success: true,
      coverLetter: coverLetter.trim(),
      tokenUsage: response.usageMetadata?.totalTokenCount || 0
    });

  } catch (error: any) {
    console.error("Error generating cover letter:", error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: "Invalid input data", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: error.message || "Failed to generate cover letter" },
      { status: 500 }
    );
  }
}
