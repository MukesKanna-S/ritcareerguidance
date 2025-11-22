import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { requireAuth } from '@/lib/auth';
import { z } from 'zod';

const sendEmailSchema = z.object({
    to: z.string().email(),
    subject: z.string().min(1),
    text: z.string().min(1),
    html: z.string().optional(),
});

export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();
        const body = await request.json();
        const validated = sendEmailSchema.parse(body);

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD, // App Password, not login password
            },
        });

        // Verify connection configuration
        try {
            await transporter.verify();
        } catch (verifyError) {
            console.error("Nodemailer verification failed:", verifyError);
            // If credentials aren't set, we can simulate success for demo purposes
            if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
                console.warn("Gmail credentials missing. Simulating email send.");
                return NextResponse.json({
                    success: true,
                    message: "Email simulated (Credentials missing)",
                    simulated: true
                });
            }
            throw new Error("Failed to connect to email server");
        }

        const info = await transporter.sendMail({
            from: `"${user.name || "Candidate"} (via Career App)" <${process.env.GMAIL_USER}>`, // Shows User's Name
            to: validated.to,
            replyTo: user.email, // Replies go to User
            subject: validated.subject,
            text: validated.text,
            html: validated.html,
        });

        console.log("Message sent: %s", info.messageId);

        return NextResponse.json({ success: true, messageId: info.messageId });

    } catch (error: any) {
        console.error("Error sending email:", error);
        return NextResponse.json(
            { error: error.message || "Failed to send email" },
            { status: 500 }
        );
    }
}
