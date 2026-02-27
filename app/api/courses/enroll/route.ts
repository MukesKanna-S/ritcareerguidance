import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/db'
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

    // Verify course exists or create it
    let course = await prisma.course.findUnique({
      where: { id: validated.courseId },
    })

    if (!course) {
      // If course doesn't exist and we have title, create it
      if (validated.title) {
        course = await prisma.course.create({
          data: {
            id: validated.courseId, // Use the provided ID (e.g. from roadmap node)
            title: validated.title,
            description: validated.description || `Course for ${validated.title}`,
            category: validated.category || 'General',
            level: 'Beginner', // Default
            provider: 'CareerAI',
            type: 'Course', // Added missing required field
            duration: 'Self-paced',
            // imageUrl: '/placeholder-course.jpg', // Removed as not in schema
            link: '#', // Mapped to 'link' field
            rating: 4.5,
            // reviews: 0, // Removed as not in schema
          }
        })
      } else {
        return NextResponse.json(
          { error: 'Course not found and no title provided for creation' },
          { status: 404 }
        )
      }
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

