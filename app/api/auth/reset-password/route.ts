import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
    try {
        const { email, token, newPassword } = await request.json();

        if (!email || !token || !newPassword) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const verificationToken = await prisma.verificationToken.findFirst({
            where: {
                identifier: email,
                token: token
            }
        });

        if (!verificationToken) {
            return NextResponse.json({ error: "Invalid verification code" }, { status: 400 });
        }

        if (new Date() > verificationToken.expires) {
            await prisma.verificationToken.deleteMany({
                where: { identifier: email, token: token }
            });
            return NextResponse.json({ error: "Verification code has expired" }, { status: 400 });
        }

        // Token is valid, hash the new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update the user
        await prisma.user.update({
            where: { email },
            data: { password: hashedPassword }
        });

        // Cleanup the token
        await prisma.verificationToken.deleteMany({
            where: { identifier: email }
        });

        return NextResponse.json({ success: true, message: "Password reset successfully" });
    } catch (error: any) {
        console.error("Error resetting password:", error);
        return NextResponse.json({ error: "Failed to reset password" }, { status: 500 });
    }
}
