import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { z } from 'zod';
import { sendMail } from '@/src/lib/mail';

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

        const info = await sendMail({
            to: validated.to,
            subject: validated.subject,
            text: validated.text,
            html: validated.html,
            replyTo: user.email || undefined,
        });

        return NextResponse.json({ success: true, messageId: info.messageId });

    } catch (error: any) {
        console.error("Error sending email:", error);
        return NextResponse.json(
            { error: error.message || "Failed to send email" },
            { status: 500 }
        );
    }
}
