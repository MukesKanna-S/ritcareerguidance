import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { auth } from "@/auth";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        // Fetch all enrollments for the user
        const enrollments = await prisma.enrollment.findMany({
            where: {
                userId: user.id,
                isEnrolled: true, // Only count currently enrolled courses
            },
            include: {
                course: true,
            },
        });

        // Calculate statistics
        let hoursLearned = 0;
        let coursesCompleted = 0;
        let totalRating = 0;
        let ratedCourses = 0;

        enrollments.forEach((enrollment) => {
            // Calculate hours learned based on progress and course duration
            // Assuming course.durationHours is available, otherwise estimate
            const duration = enrollment.course.durationHours || 10; // Default 10 hours if not set
            const progressFraction = enrollment.progress / 100;
            hoursLearned += duration * progressFraction;

            // Check completion
            if (enrollment.progress === 100) {
                coursesCompleted++;
            }

            // Calculate average rating (using course rating for now as user rating isn't implemented)
            if (enrollment.course.rating > 0) {
                totalRating += enrollment.course.rating;
                ratedCourses++;
            }
        });

        const avgRating = ratedCourses > 0 ? (totalRating / ratedCourses).toFixed(1) : "0.0";

        return NextResponse.json({
            hoursLearned: Math.round(hoursLearned),
            coursesCompleted,
            avgRating: parseFloat(avgRating),
            totalEnrolled: enrollments.length,
        });
    } catch (error) {
        console.error("Stats error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
