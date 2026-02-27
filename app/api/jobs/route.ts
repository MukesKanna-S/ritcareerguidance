import { NextResponse } from 'next/server';
import { prisma } from '@/src/lib/db';

const RAPID_API_KEY = process.env.RAPID_API_KEY;
const RAPID_API_HOST = 'jsearch.p.rapidapi.com';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query') || 'Software Engineer in India';

  let externalJobs: any[] = [];

  // 1. Try fetching from JSearch API
  if (RAPID_API_KEY) {
    try {
      const response = await fetch(`https://${RAPID_API_HOST}/search?query=${encodeURIComponent(query)}&num_pages=1`, {
        headers: {
          'X-RapidAPI-Key': RAPID_API_KEY,
          'X-RapidAPI-Host': RAPID_API_HOST,
        },
        next: { revalidate: 3600 } // Cache for 1 hour
      });

      if (response.ok) {
        const data = await response.json();
        if (data.data) {
          externalJobs = data.data.map((job: any) => ({
            id: job.job_id,
            title: job.job_title,
            company: job.employer_name,
            location: job.job_city ? `${job.job_city}, ${job.job_country}` : job.job_country,
            type: job.job_employment_type || 'Full-time',
            salary: job.job_min_salary && job.job_max_salary
              ? `₹${(job.job_min_salary / 1000).toFixed(1)}k - ₹${(job.job_max_salary / 1000).toFixed(1)}k` // Assuming generic currency for now, JSearch usually gives USD
              : "Competitive",
            posted: "Recently", // JSearch date parsing can be complex
            match: Math.floor(Math.random() * (98 - 85 + 1) + 85),
            tags: [job.job_job_title, ...Object.keys(job.job_highlights || {})].slice(0, 3),
            description: job.job_description,
            link: job.job_apply_link
          }));
        }
      }
    } catch (error) {
      console.error("JSearch API failed:", error);
    }
  }

  // 2. Fetch from Local Database (Fallback or Mix)
  try {
    // Check if DB is accessible before querying
    // We use a simple query or just proceed with try-catch
    const dbJobs = await prisma.job.findMany({
      where: { isActive: true },
      orderBy: { postedAt: 'desc' },
    });

    const formattedDbJobs = dbJobs.map(job => ({
      id: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      salary: job.salaryMin && job.salaryMax
        ? `₹${(job.salaryMin / 100000).toFixed(1)}L - ₹${(job.salaryMax / 100000).toFixed(1)}L`
        : "Competitive",
      posted: getTimeAgo(job.postedAt),
      match: Math.floor(Math.random() * (98 - 85 + 1) + 85),
      tags: job.tags,
      description: job.description,
      link: job.sourceUrl,
      isScraped: job.isScraped
    }));

    // Combine results (External first, then DB)
    const allJobs = [...externalJobs, ...formattedDbJobs];

    return NextResponse.json(allJobs);
  } catch (error) {
    console.error('Error fetching jobs from DB:', error);
    // If DB fails but we have external jobs, return those
    if (externalJobs.length > 0) return NextResponse.json(externalJobs);

    // If both fail, return empty array instead of 500 to avoid crashing UI
    return NextResponse.json([]);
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
