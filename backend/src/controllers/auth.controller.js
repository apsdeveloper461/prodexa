import bcrypt from "bcryptjs";
import { prisma } from "../db/prisma.js";
import { env } from "../config/env.js";
import { setAuthCookies, clearAuthCookies } from "../utils/jwt.js";
import { sendMail } from "../utils/mailer.js";
import {
  createEmailVerificationToken,
  verifyEmailTokenAndConsume,
  createPasswordResetToken,
  verifyPasswordResetTokenAndConsume,
} from "../utils/tokens.js";
import { ok, fail } from "../utils/respond.js";
import { uploadBufferToCloudinary } from "../utils/cloudinaryUpload.js";

const lower = (s) => s?.toLowerCase();

export async function register(req, res) {
  try {
    const { fullName, email, password } = req.body;

    const existing = await prisma.user.findUnique({
      where: { email: lower(email) },
    });
    if (existing) return fail(res, "Email already in use", 409);

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { fullName, email: lower(email), passwordHash, provider: "LOCAL" },
    });

    const token = await createEmailVerificationToken(user.id);
    const link = `${env.APP_URL}/api/auth/verify-email?token=${token}`;
    await sendMail({
      to: user.email,
      subject: "Verify your email",
      html: `<p>Hi ${user.fullName},</p><p>Verify your email by clicking:</p><p><a href="${link}">${link}</a></p><p>Expires in 60 minutes.</p>`,
    });

    return ok(
      res,
      {},
      "Verification email sent. Please check your inbox.",
      201
    );
  } catch (e) {
    return fail(res, e.message || "Server error", 500);
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email: lower(email) },
    });
    if (!user || !user.passwordHash)
      return fail(res, "Invalid credentials", 401);

    const okPass = await bcrypt.compare(password, user.passwordHash);
    if (!okPass) return fail(res, "Invalid credentials", 401);

    if (!user.emailVerifiedAt) {
      const token = await createEmailVerificationToken(user.id);
      const link = `${env.APP_URL}/api/auth/verify-email?token=${token}`;
      await sendMail({
        to: user.email,
        subject: "Verify your email",
        html: `<p>Complete verification to continue:</p><p><a href="${link}">${link}</a></p>`,
      });
      return fail(res, "Email not verified. Verification link sent.", 403);
    }

    setAuthCookies(res, user);
    return ok(
      res,
      {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        avatarUrl: user.avatarUrl || null, // <-- include avatar
      },
      "Logged in"
    );
  } catch (e) {
    return fail(res, e.message || "Server error", 500);
  }
}

export async function verifyEmail(req, res) {
  try {
    const { token } = req.query;
    if (!token) return res.redirect(`${env.FRONTEND_URL}/auth/status/failure-verified`);

    const userId = await verifyEmailTokenAndConsume(token);
    if (!userId) return res.redirect(`${env.FRONTEND_URL}/auth/status/failure-verified`);

    const user = await prisma.user.update({
      where: { id: userId },
      data: { emailVerifiedAt: new Date() },
    });

    setAuthCookies(res, user);
    return res.redirect(`${env.FRONTEND_URL}/auth/status/verified`);
  } catch (e) {
    return res.redirect(`${env.FRONTEND_URL}/auth/status/failure-verified`);
  }
}

export async function me(req, res) {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return fail(res, "User not found", 404);
    return ok(res, {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      emailVerified: !!user.emailVerifiedAt,
      provider: user.provider,
      avatarUrl: user.avatarUrl || null, // <-- include avatar
    });
  } catch (e) {
    return fail(res, e.message || "Server error", 500);
  }
}

export async function signout(_req, res) {
  try {
    clearAuthCookies(res);
    return ok(res, {}, "Signed out");
  } catch (e) {
    return fail(res, e.message || "Server error", 500);
  }
}

export async function forgotPassword(req, res) {
  try {
    const { email } = req.body;
    const user = await prisma.user.findUnique({
      where: { email: lower(email) },
    });
    if (user) {
      const token = await createPasswordResetToken(user.id);
      const link = `${env.FRONTEND_URL}/auth/reset-password?token=${token}`;
      await sendMail({
        to: user.email,
        subject: "Reset your password",
        html: `<p>Reset your password (valid 30 minutes):</p><p><a href="${link}">${link}</a></p>`,
      });
    }
    return ok(res, {}, "If the email exists, a reset link has been sent.");
  } catch (e) {
    return fail(res, e.message || "Server error", 500);
  }
}

export async function resetPassword(req, res) {
  try {
    const { token, newPassword } = req.body;
    const userId = await verifyPasswordResetTokenAndConsume(token);
    if (!userId) return fail(res, "Invalid or expired token", 400);

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({ where: { id: userId }, data: { passwordHash } });

    return ok(res, {}, "Password updated successfully");
  } catch (e) {
    return fail(res, e.message || "Server error", 500);
  }
}



export async function updateProfile(req, res) {
  try {
    const { fullName, avatarUrl } = req.body;
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(fullName ? { fullName } : {}),
        ...(avatarUrl ? { avatarUrl } : {}),
      },
    });
    return ok(
      res,
      {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        avatarUrl: user.avatarUrl || null,
      },
      "Profile updated"
    );
  } catch (e) {
    return fail(res, e.message || "Server error", 500);
  }
}



// PATCH /auth/profile  (text fields only) -> already exists in your project (optional)
// NEW: POST /auth/profile/avatar  (file upload)
export async function uploadAvatar(req, res) {
  try {
    if (!req.file) return fail(res, "Avatar file is required", 422);

    // Stable public_id so next uploads replace previous & invalidate cache
    const folder = `${env.CLOUDINARY_BASE_FOLDER}/avatars`;
    const publicId = `user_${req.user.id}`;

    const result = await uploadBufferToCloudinary(req.file.buffer, {
      folder,
      public_id: publicId,
      overwrite: true,
      invalidate: true,
      unique_filename: false,
      use_filename: false,
      // No forced format; delivery can use f_auto,q_auto on frontend
    });

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        avatarUrl: result.secure_url,
        avatarPublicId: result.public_id, // e.g., xavinex/avatars/user_<id>
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        avatarUrl: true,
        avatarPublicId: true,
      },
    });

    return ok(res, updated, "Avatar updated");
  } catch (e) {
    // Multer size/type errors come as Error objects as well
    const msg = e?.message?.includes("File too large")
      ? "File too large (max 5MB)"
      : e.message || "Upload error";
    return fail(res, msg, 400);
  }
}
