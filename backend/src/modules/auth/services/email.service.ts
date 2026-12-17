
import nodemailer from "nodemailer";

// SMTP Configuration
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST_PROVIDER,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send Email
export async function sendMail(
  to: string,
  subject: string,
  text: string
): Promise<void> {
   const info = await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
  });


const previewUrl = nodemailer.getTestMessageUrl(info);

if (previewUrl) {
  console.log("Email Preview:", previewUrl);
}



}