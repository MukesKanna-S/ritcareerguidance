import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import crypto from "crypto";
import { sendMail } from "@/src/lib/mail";

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            // Return success even if user doesn't exist to prevent email enumeration
            return NextResponse.json({ success: true, message: "If an account exists, an OTP has been sent." });
        }

        // Generate a 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        // Expires in 15 minutes
        const expires = new Date(Date.now() + 15 * 60 * 1000);

        // Delete any existing tokens for this user
        await prisma.verificationToken.deleteMany({
            where: { identifier: email },
        });

        // Save new OTP
        await prisma.verificationToken.create({
            data: {
                identifier: email,
                token: otp,
                expires,
            }
        });

        try {
            await sendMail({
                to: email,
                subject: 'Reset your AI Career password',
                text: `Your password reset code is: ${otp}. This code expires in 15 minutes.`,
                html: `
                    <h2>Password Reset Request</h2>
                    <p>We received a request to reset your password. Here is your 6-digit verification code:</p>
                    <h1 style="letter-spacing: 5px; color: #4F46E5;">${otp}</h1>
                    <p>This code will expire in 15 minutes.</p>
                    <p>If you did not request a password reset, you can safely ignore this email.</p>
                `
            });
        } catch (emailErr) {
            console.error("Failed to call sendMail:", emailErr);
            // It's okay, we'll still tell the user we processed it. 
        }

        return NextResponse.json({ success: true, message: "If an account exists, an OTP has been sent." });
    } catch (error: any) {
        console.error("Error generating forgot password token:", error);
        return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
    }
}
