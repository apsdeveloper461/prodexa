/**
 * @swagger
 * /api/auth/password-reset:
 *   post:
 *     summary: Send a password reset link to the user's email
 *     description: Sends a password reset link to the user's email if the email is associated with an account.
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
 *         description: Password reset link sent successfully
 *       400:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
import { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { passwordResetEmail } from "@/lib/email-templates";

// Nodemailer Transporter setup (SMTP)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT as string),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    try {
      const { email } = req.body;

      // Find user by email
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return res.status(400).json({ message: "User not found." });
      }

      // Generate password reset token
      const resetToken = crypto.randomBytes(20).toString("hex");
      const expiresAt = new Date(Date.now() + 1 * 60 * 60 * 1000); // 1 hour expiration

      // Store token in database
      await prisma.passwordResetToken.create({
        data: {
          token: resetToken,
          userId: user.id,
          expiresAt,
        },
      });

      // Send reset link to email
      await transporter.sendMail({
        from: "no-reply@prodexa.com",
        to: email,
        subject: "Reset your password",
        html: passwordResetEmail(
          `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`
        ),
      });

      res.status(200).json({ message: "Password reset link sent." });
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ message: "Something went wrong. Please try again later." });
    }
  } else {
    res.status(405).json({ message: "Method Not Allowed" });
  }
}
