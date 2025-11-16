import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'
import { goalCreateSchema } from '@/lib/validations'

/**
 * GET /api/goals - Get user goals
 */
export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth()
    
    const goals = await prisma.goal.findMany({
      where: { userId: user.id },
      include: {
        milestones: {
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ goals })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

/**
 * POST /api/goals - Create goal
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    
    const validated = goalCreateSchema.parse(body)
    
    const goal = await prisma.goal.create({
      data: {
        userId: user.id,
        title: validated.title,
        description: validated.description,
        category: validated.category,
        deadline: new Date(validated.deadline),
        milestones: {
          create: validated.milestones?.map((m, idx) => ({
            name: m.name,
            order: m.order ?? idx,
            done: false,
          })) || [],
        },
      },
      include: {
        milestones: true,
      },
    })

    return NextResponse.json({ goal })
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

