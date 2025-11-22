import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'
import { goalUpdateSchema } from '@/lib/validations'

/**
 * GET /api/goals/[id] - Get goal
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const user = await requireAuth()

    const goal = await prisma.goal.findFirst({
      where: {
        id: id,
        userId: user.id,
      },
      include: {
        milestones: {
          orderBy: { order: 'asc' },
        },
      },
    })

    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 })
    }

    return NextResponse.json({ goal })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/goals/[id] - Update goal
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const user = await requireAuth()
    const body = await request.json()

    const validated = goalUpdateSchema.parse(body)

    // Check ownership
    const existing = await prisma.goal.findFirst({
      where: {
        id: id,
        userId: user.id,
      },
    })

    if (!existing) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 })
    }

    const updateData: any = {}
    if (validated.title) updateData.title = validated.title
    if (validated.description) updateData.description = validated.description
    if (validated.category) updateData.category = validated.category
    if (validated.deadline) updateData.deadline = new Date(validated.deadline)

    const goal = await prisma.goal.update({
      where: { id: id },
      data: updateData,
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

/**
 * DELETE /api/goals/[id] - Delete goal
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const user = await requireAuth()

    const goal = await prisma.goal.findFirst({
      where: {
        id: id,
        userId: user.id,
      },
    })

    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 })
    }

    await prisma.goal.delete({
      where: { id: id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

