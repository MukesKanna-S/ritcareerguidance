import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

/**
 * GET /api/jobs - List jobs with filters
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get('search') || ''
    const location = searchParams.get('location') || ''
    const type = searchParams.get('type') || ''
    const tags = searchParams.get('tags')?.split(',') || []

    const where: any = {
      isActive: true,
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (location) {
      where.location = { contains: location, mode: 'insensitive' }
    }

    if (type) {
      where.type = type
    }

    if (tags.length > 0) {
      where.tags = { hasSome: tags }
    }

    const jobs = await prisma.job.findMany({
      where,
      orderBy: { postedAt: 'desc' },
      take: 50,
    })

    return NextResponse.json({ jobs })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

/**
 * POST /api/jobs/bookmark - Bookmark a job
 */
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { jobId } = body

    if (!jobId) {
      return NextResponse.json({ error: 'jobId required' }, { status: 400 })
    }

    // Check if already bookmarked
    const existing = await prisma.jobBookmark.findUnique({
      where: {
        userId_jobId: {
          userId: user.id,
          jobId,
        },
      },
    })

    if (existing) {
      // Unbookmark
      await prisma.jobBookmark.delete({
        where: { id: existing.id },
      })
      return NextResponse.json({ bookmarked: false })
    }

    // Bookmark
    await prisma.jobBookmark.create({
      data: {
        userId: user.id,
        jobId,
      },
    })

    return NextResponse.json({ bookmarked: true })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

