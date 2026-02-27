import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/db'

/**
 * GET /api/mentors - List mentors (public)
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get('search') || ''

    const where: any = {
      available: true,
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
        { expertise: { hasSome: [search] } },
      ]
    }

    const mentors = await prisma.mentor.findMany({
      where,
      orderBy: { rating: 'desc' },
      take: 50,
    })

    return NextResponse.json({ mentors })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

