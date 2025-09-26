import { err } from "inngest/types";
import nodemailer from "nodemailer"

export const sendEmail = async(to, subject, text, html) => {
try {
    const transporter = nodemailer.createTransport({
  host: process.env.MAILTRAP_SMTP_HOST,
  port:  process.env.MAILTRAP_SMTP_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user:  process.env.MAILTRAP_SMTP_USER,
    pass:  process.env.MAILTRAP_SMTP_PASS, 
  },
});

  const info = await transporter.sendMail({
    from: '"Inngest Transfer Mail Protocol',
    to,
    subject ,
    text ,
    html , // HTML body

  });
  
  console.log("Message sent:", info.messageId);
  return info;
    
} catch (error) {
    console.error("Mail Error Occurred ❌", error.message)
    throw error;
}

}