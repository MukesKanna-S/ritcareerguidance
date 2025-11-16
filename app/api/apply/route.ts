import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'
import { applicationSchema } from '@/lib/validations'

/**
 * POST /api/apply - Submit job application
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    
    const validated = applicationSchema.parse(body)
    
    // Check if already applied
    const existing = await prisma.application.findFirst({
      where: {
        userId: user.id,
        jobId: validated.jobId,
      },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'Already applied to this job' },
        { status: 400 }
      )
    }

    // Create application
    const application = await prisma.application.create({
      data: {
        userId: user.id,
        jobId: validated.jobId,
        coverLetterId: validated.coverLetterId,
        status: 'pending',
      },
      include: {
        job: true,
        coverLetter: true,
      },
    })

    // TODO: Send confirmation email via SendGrid or Clerk email

    return NextResponse.json({
      success: true,
      application,
      message: `Application submitted for ${application.job.title} at ${application.job.company}`,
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

