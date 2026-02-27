import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/db'
import { requireAuth } from '@/lib/auth'
import { generateQuizFeedback } from '@/lib/ai'
import { quizSubmitSchema } from '@/lib/validations'

/**
 * POST /api/quizzes/[id]/submit - Submit quiz with optional audio
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const user = await requireAuth()
    const body = await request.json()

    const validated = quizSubmitSchema.parse(body)

    // Get quiz
    const quiz = await prisma.quiz.findUnique({
      where: { id: id },
    })

    if (!quiz) {
      return NextResponse.json({ error: 'Quiz not found' }, { status: 404 })
    }

    const questions = quiz.questions as any[]

    // Calculate score
    let correct = 0
    questions.forEach((q, i) => {
      if (validated.answers[i] === q.correct) {
        correct++
      }
    })
    const score = Math.round((correct / questions.length) * 100)

    // Generate AI feedback
    let feedback = null
    try {
      const aiResponse = await generateQuizFeedback({
        questions,
        answers: validated.answers,
        transcription: validated.transcription,
      })

      try {
        feedback = JSON.parse(aiResponse.content)
      } catch {
        // If not JSON, create structured feedback
        feedback = {
          score,
          strengths: ['Good effort'],
          improvements: ['Practice more'],
          followUps: [],
        }
      }
    } catch (error) {
      console.error('AI feedback generation failed:', error)
      // Fallback feedback
      feedback = {
        score,
        strengths: ['Completed the quiz'],
        improvements: ['Review incorrect answers'],
        followUps: [],
      }
    }

    // Save result
    const result = await prisma.quizResult.create({
      data: {
        userId: user.id,
        quizId: id,
        score,
        answers: validated.answers,
        transcription: validated.transcription,
        audioUrl: validated.audioUrl,
        feedback: feedback as any,
      },
      include: {
        quiz: true,
      },
    })

    return NextResponse.json({
      success: true,
      result: {
        ...result,
        feedback,
      },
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

