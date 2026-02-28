import nodemailer from 'nodemailer';

interface MailOptions {
    to: string;
    subject: string;
    text: string;
    html?: string;
    replyTo?: string;
}

export async function sendMail({ to, subject, text, html, replyTo }: MailOptions) {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });

    // Verify connection configuration
    try {
        await transporter.verify();
    } catch (verifyError) {
        console.error("Nodemailer verification failed:", verifyError);
        if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
            console.warn("Gmail credentials missing. Simulating email send.");
            return { success: true, message: "Email simulated (Credentials missing)", simulated: true, messageId: "simulated" };
        }
        throw new Error("Failed to connect to email server");
    }

    const info = await transporter.sendMail({
        from: `"AI Career Coach" <${process.env.GMAIL_USER}>`,
        to,
        replyTo: replyTo || process.env.GMAIL_USER,
        subject,
        text,
        html,
    });

    console.log("Message sent: %s", info.messageId);
    return { success: true, messageId: info.messageId };
}
