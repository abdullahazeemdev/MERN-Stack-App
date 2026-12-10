import nodemailer from "nodemailer";
import dotenv from 'dotenv'

dotenv.config()

const emailConfig = {
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
};

async function sendEmailOTP(mail, otp) {
    const transporter = nodemailer.createTransport(emailConfig);


    const mailOptions = {
        from: process.env.PORTAL_EMAIL,
        to: mail,
        subject: 'OTP Verification',
        text: `Your OTP is: ${otp}`,
    };

    try {
        await transporter.sendMail(mailOptions);
        return `OTP sent to ${mail} via email`;
    } catch (error) {
        throw new Error(`Error sending OTP: ${error.message}`);
    }
}

export { sendEmailOTP };
