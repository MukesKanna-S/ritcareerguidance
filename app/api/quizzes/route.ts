import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/db'
import { getCurrentUser } from '@/lib/auth'

/**
 * GET /api/quizzes - List available quizzes
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get('category') || ''
    const difficulty = searchParams.get('difficulty') || ''

    const where: any = {
      isActive: true,
    }

    if (category) {
      where.category = category
    }

    if (difficulty) {
      where.difficulty = difficulty
    }

    const quizzes = await prisma.quiz.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 50,
    })

    return NextResponse.json({ quizzes })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

