import nodemailer from "nodemailer";
import { fileURLToPath } from "node:url";

const logo = fileURLToPath(
  new URL("../assets/email-logo.png", import.meta.url),
);

export default function sendEmail(to, { subject, text, html }) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  return transporter.sendMail({
    from: `EventFlow <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text, // for the few apps that can't show a design
    html,
    // the logo travels inside the email, because Gmail can't load it from our laptop
    attachments: [{ filename: "logo.png", path: logo, cid: "logo" }],
  });
}
