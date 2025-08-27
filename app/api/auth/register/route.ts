/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Allows users to register by providing their email, password, and full name.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 example: "user@example.com"
 *               password:
 *                 type: string
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: Confirmation code sent to the user's email.
 *       400:
 *         description: User already exists.
 *       500:
 *         description: Internal server error.
 */

import nodemailer from "nodemailer";
import { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma";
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
    const { fullName, email, password } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the user in the database
    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
      },
    });

    // Generate confirmation code and expiration time (15 minutes)
    const confirmationCode = generateConfirmationCode();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes expiration time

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
      subject: "Confirm your email",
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
