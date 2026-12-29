import nodemailer from "nodemailer";

export default function sendEmail(to, subject, text) {
  // made here, so .env is already loaded when we read it
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  return transporter.sendMail({
    from: `EventFlow <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
  });
}
