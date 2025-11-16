import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'
import { courseEnrollSchema } from '@/lib/validations'

/**
 * POST /api/courses/enroll - Enroll in course
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    
    const validated = courseEnrollSchema.parse(body)
    
    // Check if already enrolled
    const existing = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: user.id,
          courseId: validated.courseId,
        },
      },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'Already enrolled' },
        { status: 400 }
      )
    }

    // Verify course exists
    const course = await prisma.course.findUnique({
      where: { id: validated.courseId },
    })

    if (!course) {
      return NextResponse.json(
        { error: 'Course not found' },
        { status: 404 }
      )
    }

    const enrollment = await prisma.enrollment.create({
      data: {
        userId: user.id,
        courseId: validated.courseId,
        progress: 0,
      },
      include: {
        course: true,
      },
    })

    return NextResponse.json({
      success: true,
      enrollment,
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

