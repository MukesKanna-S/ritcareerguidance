import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/db'
import { requireAuth } from '@/lib/auth'
import { resumeCreateSchema } from '@/lib/validations'

/**
 * GET /api/resumes/[id] - Get resume
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const user = await requireAuth()

    const resume = await prisma.resume.findFirst({
      where: {
        id: id,
        userId: user.id,
      },
    })

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
    }

    return NextResponse.json({ resume })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/resumes/[id] - Update resume
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const user = await requireAuth()
    const body = await request.json()

    const validated = resumeCreateSchema.partial().parse(body)

    const existing = await prisma.resume.findFirst({
      where: {
        id: id,
        userId: user.id,
      },
    })

    if (!existing) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
    }

    const resume = await prisma.resume.update({
      where: { id: id },
      data: validated,
    })

    return NextResponse.json({ resume })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/resumes/[id] - Delete resume
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const user = await requireAuth()

    const resume = await prisma.resume.findFirst({
      where: {
        id: id,
        userId: user.id,
      },
    })

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
    }

    await prisma.resume.delete({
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

