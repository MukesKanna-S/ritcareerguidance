import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'
import { generateCoverLetter } from '@/lib/ai'
import { coverLetterGenerateSchema } from '@/lib/validations'

/**
 * POST /api/cover-letter/generate - Generate cover letter using AI
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    
    const validated = coverLetterGenerateSchema.parse(body)
    
    // Get resume if provided
    let resumeContent = ''
    if (validated.resumeId) {
      const resume = await prisma.resume.findFirst({
        where: {
          id: validated.resumeId,
          userId: user.id,
        },
      })
      if (resume) {
        resumeContent = JSON.stringify(resume.personalInfo)
      }
    }

    // Get user profile
    const userProfile = user.headline || user.bio || ''

    // Generate cover letter
    const aiResponse = await generateCoverLetter({
      jobTitle: validated.jobTitle,
      company: validated.company,
      resumeContent,
      userProfile,
      tone: validated.tone,
    })

    // Save to database
    const coverLetter = await prisma.coverLetter.create({
      data: {
        userId: user.id,
        resumeId: validated.resumeId,
        jobTitle: validated.jobTitle,
        company: validated.company,
        content: aiResponse.content,
        tone: validated.tone,
        generatedBy: aiResponse.model,
        tokenUsage: aiResponse.tokensUsed || undefined,
      },
    })

    return NextResponse.json({
      success: true,
      coverLetter,
    })
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

