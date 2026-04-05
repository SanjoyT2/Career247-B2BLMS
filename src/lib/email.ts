import nodemailer from "nodemailer";

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
}

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({
  to,
  subject,
  html,
}: SendEmailOptions): Promise<void> {
  const transport = getTransporter();

  try {
    await transport.sendMail({
      from: process.env.EMAIL_FROM || "Career247 LMS <noreply@career247.ai>",
      to,
      subject,
      html,
    });
  } catch (error) {
    console.error("Failed to send email:", error);
    // Don't throw - email failure shouldn't break the app
  }
}

export default sendEmail;
