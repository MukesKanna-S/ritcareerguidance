import { NextResponse } from 'next/server';
import { prisma } from '@/src/lib/db';

export async function GET() {
    try {
        const feeds = await prisma.feedItem.findMany({
            orderBy: {
                publishedAt: 'desc',
            },
            take: 10,
        });

        return NextResponse.json({ feeds });
    } catch (error) {
        console.error('Failed to fetch feeds:', error);
        return NextResponse.json({ error: 'Failed to fetch feeds' }, { status: 500 });
    }
}
