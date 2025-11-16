import { GoogleGenerativeAI } from '@google/generative-ai'
import OpenAI from 'openai'

/**
 * AI wrapper for Gemini (primary) and OpenAI (fallback)
 */

const geminiClient = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null

const openaiClient = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

export interface AIResponse {
  content: string
  tokensUsed?: number
  model: 'gemini' | 'openai'
}

/**
 * Generate text using Gemini (fallback to OpenAI)
 */
export async function generateText(
  prompt: string,
  options?: {
    maxTokens?: number
    temperature?: number
  }
): Promise<AIResponse> {
  const maxTokens = options?.maxTokens || 1000
  const temperature = options?.temperature || 0.7

  // Try Gemini first
  if (geminiClient) {
    try {
      const model = geminiClient.getGenerativeModel({ model: 'gemini-pro' })
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          maxOutputTokens: maxTokens,
          temperature,
        },
      })
      
      const response = result.response
      const text = response.text()
      
      return {
        content: text,
        tokensUsed: response.usageMetadata?.totalTokenCount,
        model: 'gemini',
      }
    } catch (error) {
      console.error('Gemini error:', error)
      // Fall through to OpenAI
    }
  }

  // Fallback to OpenAI
  if (openaiClient) {
    try {
      const completion = await openaiClient.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: maxTokens,
        temperature,
      })

      return {
        content: completion.choices[0]?.message?.content || '',
        tokensUsed: completion.usage?.total_tokens,
        model: 'openai',
      }
    } catch (error) {
      console.error('OpenAI error:', error)
      throw new Error('AI service unavailable')
    }
  }

  throw new Error('No AI service configured')
}

/**
 * Generate cover letter with India context
 */
export async function generateCoverLetter(params: {
  jobTitle: string
  company: string
  resumeContent?: string
  userProfile?: string
  tone?: string
}): Promise<AIResponse> {
  const prompt = `You are an expert Indian career coach. Using the resume and profile below, craft a concise 200-300 word cover letter for ${params.jobTitle} at ${params.company} (mention India-specific context when relevant, such as Indian market experience, local industry knowledge, or cultural fit). 

Tone: ${params.tone || 'professional'}

${params.resumeContent ? `Resume:\n${params.resumeContent}\n\n` : ''}
${params.userProfile ? `Profile:\n${params.userProfile}\n\n` : ''}

Generate a professional cover letter that:
1. Highlights relevant experience
2. Shows enthusiasm for the role and company
3. Mentions India-specific context when appropriate
4. Is concise and impactful
5. Uses Indian English conventions

Cover Letter:`

  return generateText(prompt, { maxTokens: 500, temperature: 0.8 })
}

/**
 * Generate course recommendations with India context
 */
export async function generateCourseRecommendations(params: {
  userSkills: string[]
  resumeContent?: string
  goals?: string[]
  jobMarketContext?: string
}): Promise<AIResponse> {
  const prompt = `Given the following user profile, recommend 5 ranked courses that would help advance their career in the Indian job market.

User Skills: ${params.userSkills.join(', ')}
${params.resumeContent ? `Resume Summary:\n${params.resumeContent}\n` : ''}
${params.goals ? `Career Goals: ${params.goals.join(', ')}\n` : ''}

For each course, provide:
1. Title
2. Provider (prefer India providers: NPTEL, Coursera India, upGrad, Simplilearn, Internshala, or India-available options)
3. Duration
4. Why it's recommended (specific to Indian job market)
5. How it maps to job roles in India

Format as JSON array:
[
  {
    "title": "...",
    "provider": "...",
    "duration": "...",
    "reason": "...",
    "jobRoles": ["...", "..."]
  }
]`

  return generateText(prompt, { maxTokens: 1500, temperature: 0.7 })
}

/**
 * Generate quiz feedback
 */
export async function generateQuizFeedback(params: {
  questions: any[]
  answers: any[]
  transcription?: string
}): Promise<AIResponse> {
  const prompt = `Analyze the following interview quiz responses and provide constructive feedback.

Questions and Answers:
${params.questions.map((q, i) => `Q${i + 1}: ${q.question}\nA${i + 1}: ${params.answers[i] || 'No answer'}`).join('\n\n')}

${params.transcription ? `Audio Transcription:\n${params.transcription}\n` : ''}

Provide feedback in JSON format:
{
  "score": 0-100,
  "strengths": ["...", "..."],
  "improvements": ["...", "..."],
  "followUps": ["...", "..."]
}`

  return generateText(prompt, { maxTokens: 800, temperature: 0.6 })
}

