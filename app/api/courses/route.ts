import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

/**
 * GET /api/courses - List courses (public)
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const provider = searchParams.get('provider') || ''

    const where: any = {
      isActive: true,
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (category) {
      where.category = category
    }

    if (provider) {
      where.provider = { contains: provider, mode: 'insensitive' }
    }

    const courses = await prisma.course.findMany({
      where,
      orderBy: { rating: 'desc' },
      take: 50,
    })

    // Check user enrollments if authenticated
    const user = await getCurrentUser()
    let enrollments: any[] = []
    if (user) {
      enrollments = await prisma.enrollment.findMany({
        where: { userId: user.id },
        select: { courseId: true, progress: true },
      })
    }

    const enrollmentMap = new Map(
      enrollments.map(e => [e.courseId, e.progress])
    )

    const coursesWithEnrollment = courses.map(course => ({
      ...course,
      enrolled: enrollmentMap.has(course.id),
      progress: enrollmentMap.get(course.id) || 0,
    }))

    return NextResponse.json({ courses: coursesWithEnrollment })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

