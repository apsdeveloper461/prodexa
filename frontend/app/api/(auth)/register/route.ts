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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, password } = body;

    // Check if user already exists
    if (!email) {
      return new Response(JSON.stringify({ message: "Email is required." }), {
        status: 400,
      });
    }
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return new Response(JSON.stringify({ message: "User already exists." }), {
        status: 400,
      });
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

    return new Response(
      JSON.stringify({ message: "Confirmation code sent." }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({
        message: "Something went wrong. Please try again later.",
      }),
      { status: 500 }
    );
  }
}
