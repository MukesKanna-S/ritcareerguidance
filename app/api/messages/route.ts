import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'
import { z } from 'zod'

const messageSchema = z.object({
    receiverId: z.string(),
    content: z.string().min(1),
})

/**
 * GET /api/messages?userId=... - Get messages with a specific user
 */
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth()
        const searchParams = request.nextUrl.searchParams
        const otherUserId = searchParams.get('userId')

        if (!otherUserId) {
            return NextResponse.json(
                { error: 'User ID required' },
                { status: 400 }
            )
        }

        const messages = await prisma.message.findMany({
            where: {
                OR: [
                    { senderId: user.id, receiverId: otherUserId },
                    { senderId: otherUserId, receiverId: user.id },
                ],
            },
            orderBy: { createdAt: 'asc' },
            include: {
                sender: {
                    select: { id: true, name: true, image: true },
                },
                receiver: {
                    select: { id: true, name: true, image: true },
                },
            },
        })

        return NextResponse.json({ messages })
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}

/**
 * POST /api/messages - Send a message
 */
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth()
        const body = await request.json()
        const validated = messageSchema.parse(body)

        const message = await prisma.message.create({
            data: {
                senderId: user.id,
                receiverId: validated.receiverId,
                content: validated.content,
            },
            include: {
                sender: {
                    select: { id: true, name: true, image: true },
                },
            },
        })

        return NextResponse.json({ message })
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}
