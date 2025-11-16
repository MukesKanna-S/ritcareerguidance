import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'
import { mentorBookSessionSchema } from '@/lib/validations'

/**
 * POST /api/mentors/book-session - Book mentor session
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    
    const validated = mentorBookSessionSchema.parse(body)
    
    // Verify mentor exists
    const mentor = await prisma.mentor.findUnique({
      where: { id: validated.mentorId },
    })

    if (!mentor) {
      return NextResponse.json(
        { error: 'Mentor not found' },
        { status: 404 }
      )
    }

    if (!mentor.available) {
      return NextResponse.json(
        { error: 'Mentor is not available' },
        { status: 400 }
      )
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId: user.id,
        mentorId: validated.mentorId,
        scheduledAt: new Date(validated.scheduledAt),
        notes: validated.notes,
        status: 'pending',
      },
      include: {
        mentor: true,
      },
    })

    // TODO: Send calendar invite (ICS) and email confirmation

    return NextResponse.json({
      success: true,
      booking,
      message: `Session booked with ${mentor.name}`,
    })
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

