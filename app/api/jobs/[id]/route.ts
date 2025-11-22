import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

/**
 * GET /api/jobs/[id] - Get job details
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const user = await getCurrentUser()

    const job = await prisma.job.findUnique({
      where: { id: id },
      include: {
        _count: {
          select: { applications: true },
        },
      },
    })

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 })
    }

    // Check if user has bookmarked this job
    let isBookmarked = false
    if (user) {
      const bookmark = await prisma.jobBookmark.findUnique({
        where: {
          userId_jobId: {
            userId: user.id,
            jobId: job.id,
          },
        },
      })
      isBookmarked = !!bookmark
    }

    return NextResponse.json({
      ...job,
      isBookmarked,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

