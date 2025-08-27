/**
 * @swagger
 * /api/auth/o/login:
 *   post:
 *     summary: User login using email and password
 *     description: Logs the user in using email and password. If email is not verified, sends a confirmation code.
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
 *               password:
 *                 type: string
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Invalid credentials or email not verified
 *       500:
 *         description: Internal server error
 */
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
import prisma from "@/lib/prisma";
import { verificationEmail } from "@/lib/email-templates";

// Extend NextAuth types to include 'id' on session.user
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }
}

// Create Nodemailer transporter (SMTP)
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

export default NextAuth({
  providers: [
    // Google OAuth provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),

    // GitHub OAuth provider
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    }),

    // Custom CredentialsProvider for email/password login
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const { email, password } = credentials!;

        // Find the user by email in the database
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
          return null;
        }

        // Check if the user's email is verified
        if (!user.emailVerified) {
          // Generate a new confirmation code and expiration time (15 minutes)
          const confirmationCode = generateConfirmationCode();
          const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes expiration

          // Store confirmation code in the database
          await prisma.confirmationCode.create({
            data: {
              code: confirmationCode,
              userId: user.id,
              expiresAt,
            },
          });

          // Send the confirmation code via email
          await transporter.sendMail({
            from: "no-reply@prodexa.com",
            to: email,
            subject: "Confirm your email",
            html: verificationEmail(confirmationCode),
          });

          // Reject login attempt and inform the user to verify email
          throw new Error("Email not verified. Please check your inbox.");
        }

        // Check password validity
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
          return null;
        }

        return user;
      },
    }),
  ],

  // Use Prisma Adapter for integrating with Prisma ORM
  adapter: PrismaAdapter(prisma),

  // Session management using JWT
  session: {
    strategy: "jwt", // Use JWT for session handling
  },

  // Callback to store user information into the session
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id);
        session.user.email = token.email;
      }
      return session;
    },
  },

  // Custom pages for login
  pages: {
    signIn: "/auth/login", // Redirect to a custom login page
  },
});
