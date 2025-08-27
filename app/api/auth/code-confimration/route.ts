/**
 * @swagger
 * /api/auth/confirm-email:
 *   post:
 *     summary: Confirm user's email address
 *     description: Confirms a user's email address by validating the confirmation code.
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
 *               code:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Email verified successfully
 *       400:
 *         description: Invalid or expired confirmation code
 *       404:
 *         description: User not found
 */

import { NextApiRequest, NextApiResponse } from "next";
import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";
import { serialize } from "cookie";

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { email, code } = req.body;

    // Find the user by email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Find the confirmation code in the database
    const confirmationCode = await prisma.confirmationCode.findFirst({
      where: { userId: user.id, code },
    });

    if (!confirmationCode) {
      return res.status(400).json({ message: "Invalid code." });
    }

    // Check if the code has expired
    if (confirmationCode.expiresAt < new Date()) {
      return res
        .status(400)
        .json({ message: "Confirmation code has expired." });
    }

    // Update user status to verified
    await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: true },
    });

    // Generate JWT token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret || typeof jwtSecret !== "string") {
      throw new Error("JWT secret is not defined in environment variables.");
    }
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      jwtSecret,
      { expiresIn: "1h" }
    );

    // Set JWT token in an HTTP-only cookie
    res.setHeader(
      "Set-Cookie",
      serialize("auth_token", token, {
        httpOnly: true, // Prevent client-side access to the cookie
        secure: process.env.NODE_ENV === "production", // Only set the cookie over HTTPS in production
        maxAge: 60 * 60, // 1 hour expiration
        path: "/",
      })
    );

    res.status(200).json({ message: "Email verified successfully." });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Something went wrong. Please try again later." });
  }
}
