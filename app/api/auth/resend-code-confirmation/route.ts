/**
 * @swagger
 * /api/auth/send-confirmation-code:
 *   post:
 *     summary: Send a confirmation code to the user's email for verification
 *     description: Sends a 6-digit confirmation code to the user's email if they are not already verified.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: "user@example.com"
 *     responses:
 *       200:
 *         description: Confirmation code sent successfully
 *       400:
 *         description: User not found or email already verified
 *       500:
 *         description: Internal server error
 */
import { NextApiRequest, NextApiResponse } from "next";
import prisma from "@/lib/prisma";
import nodemailer from "nodemailer";
import { verificationEmail } from "@/lib/email-templates";

// Nodemailer transporter setup (SMTP)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT as string),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Generate random 6-digit confirmation code
const generateConfirmationCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { email } = req.body;

    // Find user by email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    // Check if email is verified
    if (user.emailVerified) {
      return res.status(400).json({ message: "Email already verified." });
    }

    // Generate a new confirmation code and expiration time (15 minutes)
    const confirmationCode = generateConfirmationCode();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes expiration

    // Save confirmation code to the database
    await prisma.confirmationCode.create({
      data: {
        code: confirmationCode,
        userId: user.id,
        expiresAt,
      },
    });

    // Send confirmation code via email
    await transporter.sendMail({
      from: "no-reply@prodexa.com",
      to: email,
      subject: "Email Verification",
      html: verificationEmail(confirmationCode),
    });

    res.status(200).json({ message: "Confirmation code sent." });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Something went wrong. Please try again later." });
  }
}
