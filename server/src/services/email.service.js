import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export function sendResetEmail(to, link) {
  return transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: "Reset your password",
    text: `Reset your password (link expires in 30 minutes):\n${link}\n\nIf you did not request this, ignore this email.`,
  });
}