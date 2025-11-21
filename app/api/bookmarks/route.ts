import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

/**
 * GET /api/bookmarks - Get all bookmarked job IDs for the current user
 */
export async function GET() {
    try {
        const user = await requireAuth();

        const bookmarks = await prisma.jobBookmark.findMany({
            where: {
                userId: user.id,
            },
            select: {
                jobId: true,
            },
        });

        const bookmarkedJobIds = bookmarks.map(b => b.jobId);

        return NextResponse.json(bookmarkedJobIds);
    } catch (error) {
        console.error('Error fetching bookmarks:', error);
        return NextResponse.json({ error: 'Failed to fetch bookmarks' }, { status: 500 });
    }
}

/**
 * POST /api/bookmarks - Toggle bookmark for a job
 * Body: { jobId: string }
 */
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();
        const { jobId } = await request.json();

        if (!jobId) {
            return NextResponse.json({ error: 'Job ID is required' }, { status: 400 });
        }

        // Check if already bookmarked
        const existingBookmark = await prisma.jobBookmark.findUnique({
            where: {
                userId_jobId: {
                    userId: user.id,
                    jobId,
                },
            },
        });

        if (existingBookmark) {
            // Remove bookmark
            await prisma.jobBookmark.delete({
                where: {
                    id: existingBookmark.id,
                },
            });
            return NextResponse.json({ bookmarked: false, message: 'Bookmark removed' });
        } else {
            // Add bookmark
            await prisma.jobBookmark.create({
                data: {
                    userId: user.id,
                    jobId,
                },
            });
            return NextResponse.json({ bookmarked: true, message: 'Job bookmarked' });
        }
    } catch (error) {
        console.error('Error toggling bookmark:', error);
        return NextResponse.json({ error: 'Failed to toggle bookmark' }, { status: 500 });
    }
}
