import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { auth } from "@/auth";

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { courseId } = await req.json();

        if (!courseId) {
            return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        // Soft unenroll: Update isEnrolled to false instead of deleting
        const enrollment = await prisma.enrollment.update({
            where: {
                userId_courseId: {
                    userId: user.id,
                    courseId: courseId.toString(),
                },
            },
            data: {
                isEnrolled: false,
            },
        });

        return NextResponse.json({ success: true, enrollment });
    } catch (error) {
        console.error("Unenrollment error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
