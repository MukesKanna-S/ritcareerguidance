import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'
import { resumeCreateSchema } from '@/lib/validations'

/**
 * GET /api/resumes - Get user resumes
 */
export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth()
    
    const resumes = await prisma.resume.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: 'desc' },
    })

    return NextResponse.json({ resumes })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

/**
 * POST /api/resumes - Create resume
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    
    const validated = resumeCreateSchema.parse(body)
    
    const resume = await prisma.resume.create({
      data: {
        userId: user.id,
        title: validated.title || 'My Resume',
        personalInfo: validated.personalInfo,
        experiences: validated.experiences,
        educations: validated.educations,
        skills: validated.skills,
      },
    })

    return NextResponse.json({ resume })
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

