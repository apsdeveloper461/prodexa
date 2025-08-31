import crypto from "crypto";
import { prisma } from "../db/prisma.js";

const hash = (val) => crypto.createHash("sha256").update(val).digest("hex");

export async function createEmailVerificationToken(userId, ttlMinutes = 60) {
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = hash(token);
  const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);

  await prisma.emailVerificationToken
    .deleteMany({ where: { userId } })
    .catch(() => {});
  await prisma.emailVerificationToken.create({
    data: { userId, tokenHash, expiresAt },
  });
  return token;
}

export async function verifyEmailTokenAndConsume(token) {
  const tokenHash = hash(token);
  const record = await prisma.emailVerificationToken.findUnique({
    where: { tokenHash },
  });
  if (!record) return null;
  if (record.expiresAt < new Date()) {
    await prisma.emailVerificationToken
      .delete({ where: { tokenHash } })
      .catch(() => {});
    return null;
  }
  await prisma.emailVerificationToken
    .delete({ where: { tokenHash } })
    .catch(() => {});
  return record.userId;
}

export async function createPasswordResetToken(userId, ttlMinutes = 30) {
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = hash(token);
  const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);

  await prisma.passwordResetToken
    .deleteMany({ where: { userId } })
    .catch(() => {});
  await prisma.passwordResetToken.create({
    data: { userId, tokenHash, expiresAt },
  });
  return token;
}

export async function verifyPasswordResetTokenAndConsume(token) {
  const tokenHash = hash(token);
  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
  });
  if (!record) return null;
  if (record.expiresAt < new Date()) {
    await prisma.passwordResetToken
      .delete({ where: { tokenHash } })
      .catch(() => {});
    return null;
  }
  await prisma.passwordResetToken
    .delete({ where: { tokenHash } })
    .catch(() => {});
  return record.userId;
}
