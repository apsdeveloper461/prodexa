import nodemailer from "nodemailer";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma";
import { verificationEmail } from "@/lib/email-templates";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: "Email and password are required." }),
        { status: 400 }
      );
    }

    // Find user by email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return new Response(JSON.stringify({ error: "Invalid credentials." }), {
        status: 401,
      });
    }

    // Check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return new Response(JSON.stringify({ error: "Invalid credentials." }), {
        status: 401,
      });
    }

    // Check if email is verified
    if (!user.emailVerified) {
      // Generate confirmation code and expiration time (15 minutes)
      const confirmationCode = Math.floor(
        100000 + Math.random() * 900000
      ).toString();
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes expiration

      // Save confirmation code to the database
      await prisma.confirmationCode.create({
        data: {
          code: confirmationCode,
          userId: user.id,
          expiresAt,
        },
      });

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT as string),
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: "no-reply@prodexa.com",
        to: email,
        subject: "Confirm your email",
        html: verificationEmail(confirmationCode),
      });

      return new Response(
        JSON.stringify({
          error: "Email not verified. Confirmation code sent.",
        }),
        { status: 403 }
      );
    }

    // Return user data (do not include password)
    const { password: _, ...userData } = user;
    return new Response(JSON.stringify({ user: userData }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal server error." }), {
      status: 500,
    });
  }
}
