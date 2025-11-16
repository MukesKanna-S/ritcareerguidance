import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

/**
 * GET /api/dashboard - Get dashboard aggregated data
 */
export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth()
    
    // Get all user data in parallel
    const [
      profile,
      resumes,
      applications,
      goals,
      enrollments,
      quizResults,
      bookmarks,
    ] = await Promise.all([
      prisma.user.findUnique({
        where: { id: user.id },
        select: {
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          location: true,
          linkedinUrl: true,
          headline: true,
          bio: true,
        },
      }),
      prisma.resume.findMany({
        where: { userId: user.id },
        take: 1,
      }),
      prisma.application.findMany({
        where: { userId: user.id },
        include: { job: true },
        orderBy: { appliedAt: 'desc' },
        take: 10,
      }),
      prisma.goal.findMany({
        where: { userId: user.id },
        include: {
          milestones: true,
        },
      }),
      prisma.enrollment.findMany({
        where: { userId: user.id },
        include: { course: true },
        take: 5,
      }),
      prisma.quizResult.findMany({
        where: { userId: user.id },
        orderBy: { completedAt: 'desc' },
        take: 10,
      }),
      prisma.jobBookmark.findMany({
        where: { userId: user.id },
        include: { job: true },
        take: 10,
      }),
    ])

    // Calculate stats
    const profileCompletion = calculateProfileCompletion(profile)
    const activeGoals = goals.filter(g => g.status === 'in-progress')
    const completedGoals = goals.filter(g => g.status === 'completed')
    const avgGoalProgress = activeGoals.length > 0
      ? Math.round(activeGoals.reduce((sum, g) => sum + g.progress, 0) / activeGoals.length)
      : 0

    // Get recent quiz scores for sparkline
    const quizScores = quizResults.map(q => ({
      date: q.completedAt.toISOString(),
      score: q.score,
    }))

    // Get recommended courses (from AI recommendations)
    const courseRecs = await prisma.courseRecommendation.findMany({
      where: { userId: user.id },
      include: { course: true },
      orderBy: { matchScore: 'desc' },
      take: 5,
    })

    // Get recommended jobs (based on skills/profile)
    const recommendedJobs = await prisma.job.findMany({
      where: {
        isActive: true,
        // TODO: Add skill matching logic
      },
      orderBy: { postedAt: 'desc' },
      take: 5,
    })

    return NextResponse.json({
      profile,
      stats: {
        profileCompletion,
        applicationsCount: applications.length,
        activeGoals: activeGoals.length,
        completedGoals: completedGoals.length,
        avgGoalProgress,
        enrolledCourses: enrollments.length,
      },
      recentApplications: applications,
      recentQuizScores: quizScores,
      recommendedCourses: courseRecs.map(cr => ({
        ...cr.course,
        reason: cr.reason,
        matchScore: cr.matchScore,
      })),
      recommendedJobs,
      bookmarkedJobs: bookmarks.map(b => b.job),
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

function calculateProfileCompletion(profile: any): number {
  let completed = 0
  const fields = ['firstName', 'email', 'phone', 'location', 'headline', 'bio']
  fields.forEach(field => {
    if (profile?.[field]) completed++
  })
  return Math.round((completed / fields.length) * 100)
}

