import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        postedAt: 'desc',
      },
    });

    // Transform data to match frontend expectations if needed
    // But since we seeded based on frontend data, it should be close.
    // We might need to format the salary range string.

    const formattedJobs = jobs.map(job => ({
      id: job.id, // This is now a string (CUID)
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      salary: job.salaryMin && job.salaryMax
        ? `₹${(job.salaryMin / 100000).toFixed(1)}L - ₹${(job.salaryMax / 100000).toFixed(1)}L`
        : "Competitive",
      posted: getTimeAgo(job.postedAt),
      match: Math.floor(Math.random() * (98 - 85 + 1) + 85), // Simulate match score for now
      tags: job.tags,
      description: job.description,
    }));

    return NextResponse.json(formattedJobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

function getTimeAgo(date: Date) {
  const now = new Date();
  const diffMs = now.getTime() - new Date(date).getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "1 day ago";
  return `${diffDays} days ago`;
}
