import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

export async function POST(req: Request) {
    try {
        const { type, userProfile } = await req.json();
        // User requested "gemini 2.5 flash exp", likely referring to gemini-2.0-flash-exp
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

        let prompt = "";
        if (type === 'jobs') {
            prompt = `Based on the user profile: ${JSON.stringify(userProfile)}, suggest 3 job recommendations. Return ONLY a JSON object with a "jobs" array containing objects with: title, company, matchScore (number), reasons (array of strings), skillsToHighlight (array of strings).`;
        } else if (type === 'learning') {
            prompt = `Based on the user profile: ${JSON.stringify(userProfile)}, suggest 3 learning paths. Return ONLY a JSON object with a "learningPaths" array containing objects with: title, difficulty, duration, skills (array of strings), impact.`;
        } else if (type === 'skills') {
            prompt = `Based on the user profile: ${JSON.stringify(userProfile)}, suggest 3 skills to develop. Return ONLY a JSON object with a "skills" array containing objects with: name, priority (High/Medium/Low), demand, resourceType, benefit.`;
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown code blocks if present
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const data = JSON.parse(cleanText);

        return NextResponse.json({ recommendations: data });
    } catch (error: any) {
        console.error('AI Recommendation Error:', error);
        // Log more details for debugging
        if (process.env.GEMINI_API_KEY) {
            console.log('Gemini API Key is present');
        } else {
            console.error('Gemini API Key is MISSING');
        }
        return NextResponse.json({
            error: error.message || 'Internal Server Error',
            details: error.toString()
        }, { status: 500 });
    }
}
