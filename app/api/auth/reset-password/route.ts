/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Reset user's password
 *     description: Allows users to reset their password using a valid reset token and new password.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 example: "1234567890abcdef"
 *               newPassword:
 *                 type: string
 *                 example: "newpassword123"
 *     responses:
 *       200:
 *         description: Password reset successfully
 *       400:
 *         description: Invalid or expired token
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
import { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import bcrypt from "bcrypt";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";
import { serialize } from "cookie";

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

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    try {
      const { token, newPassword } = req.body;

      // Find the reset token in the database
      const resetToken = await prisma.passwordResetToken.findUnique({
        where: { token: token }, // Use the token directly as a unique field
      });

      if (!resetToken) {
        return res.status(400).json({ message: "Invalid or expired token." });
      }

      // Check if the token has expired
      if (resetToken.expiresAt < new Date()) {
        return res.status(400).json({ message: "Token has expired." });
      }

      // Find the user associated with the token
      const user = await prisma.user.findUnique({
        where: { id: resetToken.userId },
      });

      if (!user) {
        return res.status(400).json({ message: "User not found." });
      }

      // Hash the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update user's password in the database
      await prisma.user.update({
        where: { id: user.id },
        data: { password: hashedPassword },
      });

      // Delete the reset token after successful password change
      await prisma.passwordResetToken.delete({
        where: { token },
      });

      // Optionally, generate and set a new JWT token in a secure cookie (for logging in the user automatically)
      if (!process.env.JWT_SECRET || typeof process.env.JWT_SECRET !== "string") {
        return res.status(500).json({ message: "JWT secret is not configured." });
      }
      const jwtToken = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
      );

      res.setHeader(
        "Set-Cookie",
        serialize("auth_token", jwtToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production", // Set cookie only over HTTPS in production
          maxAge: 60 * 60, // 1 hour expiration
          path: "/",
        })
      );

      res
        .status(200)
        .json({ message: "Password has been reset successfully." });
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
