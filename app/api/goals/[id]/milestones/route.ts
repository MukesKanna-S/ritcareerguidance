import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/db'
import { auth } from '@/auth'

/**
 * PUT /api/goals/[id]/milestones - Toggle milestone
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const session = await auth()
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const user = session.user

    const body = await request.json()
    const { milestoneIndex, done } = body

    if (typeof milestoneIndex !== 'number' || typeof done !== 'boolean') {
      return NextResponse.json(
        { error: 'milestoneIndex and done required' },
        { status: 400 }
      )
    }

    // Verify goal ownership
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

    // Find milestone by index
    const milestone = goal.milestones[milestoneIndex]
    if (!milestone) {
      return NextResponse.json({ error: 'Milestone not found' }, { status: 404 })
    }

    // Update milestone
    const updatedMilestone = await prisma.goalMilestone.update({
      where: { id: milestone.id },
      data: { done },
    })

    // Recalculate progress
    const allMilestones = await prisma.goalMilestone.findMany({
      where: { goalId: id },
    })
    const doneCount = allMilestones.filter(m => m.done).length
    const totalCount = allMilestones.length
    const newProgress = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0
    const newStatus = newProgress === 100 ? 'completed' : 'in-progress'

    const updatedGoal = await prisma.goal.update({
      where: { id: id },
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
      milestone: updatedMilestone,
      goal: updatedGoal,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}


