import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

/**
 * PUT /api/goals/[id]/milestones - Toggle milestone
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    const { milestoneId, done } = body

    if (!milestoneId || typeof done !== 'boolean') {
      return NextResponse.json(
        { error: 'milestoneId and done required' },
        { status: 400 }
      )
    }

    // Verify goal ownership
    const goal = await prisma.goal.findFirst({
      where: {
        id: params.id,
        userId: user.id,
      },
    })

    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 })
    }

    // Update milestone
    const milestone = await prisma.goalMilestone.update({
      where: { id: milestoneId },
      data: { done },
    })

    // Recalculate progress
    const allMilestones = await prisma.goalMilestone.findMany({
      where: { goalId: params.id },
    })
    const doneCount = allMilestones.filter(m => m.done).length
    const totalCount = allMilestones.length
    const newProgress = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0
    const newStatus = newProgress === 100 ? 'completed' : 'in-progress'

    const updatedGoal = await prisma.goal.update({
      where: { id: params.id },
      data: {
        progress: newProgress,
        status: newStatus,
      },
      include: {
        milestones: {
          orderBy: { order: 'asc' },
        },
      },
    })

    return NextResponse.json({
      milestone,
      goal: updatedGoal,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

