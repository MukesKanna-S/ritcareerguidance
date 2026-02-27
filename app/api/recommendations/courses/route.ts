import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/db'
import { requireAuth } from '@/lib/auth'
import { generateCourseRecommendations } from '@/lib/ai'

/**
 * POST /api/recommendations/courses - Get AI-generated course recommendations
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()

    // Get user data
    const [resumes, goals] = await Promise.all([
      prisma.resume.findMany({
        where: { userId: user.id },
        take: 1,
        orderBy: { updatedAt: 'desc' },
      }),
      prisma.goal.findMany({
        where: { userId: user.id, status: 'in-progress' },
        take: 5,
      }),
    ])

    const resumeContent = resumes[0]
      ? JSON.stringify(resumes[0].personalInfo)
      : undefined

    const userSkills = resumes[0]?.skills || []
    const goalsList = goals.map(g => g.title)

    // Generate recommendations
    const aiResponse = await generateCourseRecommendations({
      userSkills,
      resumeContent,
      goals: goalsList,
    })

    // Parse JSON response
    let recommendations
    try {
      recommendations = JSON.parse(aiResponse.content)
    } catch {
      // Fallback if not valid JSON
      recommendations = []
    }

    // Match with existing courses or create recommendations
    const courseRecs = []
    for (const rec of recommendations) {
      // Try to find existing course
      let course = await prisma.course.findFirst({
        where: {
          title: { contains: rec.title, mode: 'insensitive' },
          provider: { contains: rec.provider, mode: 'insensitive' },
        },
      })

      if (!course) {
        // Create course if doesn't exist
        course = await prisma.course.create({
          data: {
            title: rec.title,
            provider: rec.provider,
            duration: rec.duration || 'N/A',
            category: 'General',
            level: 'Intermediate',
            description: rec.reason,
            rating: 4.5,
            type: 'Course',
          },
        })
      }

      // Create recommendation record
      await prisma.courseRecommendation.upsert({
        where: {
          userId_courseId: {
            userId: user.id,
            courseId: course.id,
          },
        },
        create: {
          userId: user.id,
          courseId: course.id,
          reason: rec.reason,
          matchScore: 85, // Default score
        },
        update: {
          reason: rec.reason,
          generatedAt: new Date(),
        },
      })

      courseRecs.push({
        ...course,
        reason: rec.reason,
        matchScore: 85,
      })
    }

    return NextResponse.json({
      recommendations: courseRecs,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

