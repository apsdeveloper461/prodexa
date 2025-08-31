import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as GitHubStrategy } from "passport-github2";
import { prisma } from "../db/prisma.js";
import { env } from "./env.js";

const getAvatar = (profile) => profile?.photos?.[0]?.value || null;

// Google
passport.use(
  new GoogleStrategy(
    {
      clientID: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      callbackURL: env.GOOGLE_CALLBACK_URL
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value?.toLowerCase();
        const providerId = profile.id;
        const avatarUrl = getAvatar(profile);

        let user = await prisma.user.findUnique({ where: { providerId } });
        if (!user) {
          const useEmail = email || `google_${providerId}@oauth.local`;
          user = await prisma.user.upsert({
            where: { email: useEmail },
            update: {
              provider: "GOOGLE",
              providerId,
              emailVerifiedAt: new Date(),
              avatarUrl, // update avatar if changed
            },
            create: {
              fullName: profile.displayName || "Google User",
              email: useEmail,
              provider: "GOOGLE",
              providerId,
              emailVerifiedAt: new Date(),
              avatarUrl, // save avatar on create
            },
          });
        } else if (avatarUrl && user.avatarUrl !== avatarUrl) {
          // keep avatar fresh on future logins
          user = await prisma.user.update({
            where: { id: user.id },
            data: { avatarUrl },
          });
        }
        return done(null, user);
      } catch (e) {
        return done(e);
      }
    }
  )
);

// GitHub
passport.use(
  new GitHubStrategy(
    {
      clientID: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
      callbackURL: env.GITHUB_CALLBACK_URL,
      scope: ["user:email"],
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const primary = profile.emails?.find(e => e.verified) || profile.emails?.[0];
        const email = primary?.value?.toLowerCase();
        const providerId = profile.id;
        const avatarUrl = getAvatar(profile);

        let user = await prisma.user.findUnique({ where: { providerId } });
        if (!user) {
          const useEmail = email || `github_${providerId}@oauth.local`;
          user = await prisma.user.upsert({
            where: { email: useEmail },
            update: {
              provider: "GITHUB",
              providerId,
              emailVerifiedAt: new Date(),
              avatarUrl,
            },
            create: {
              fullName: profile.displayName || profile.username || "GitHub User",
              email: useEmail,
              provider: "GITHUB",
              providerId,
              emailVerifiedAt: new Date(),
              avatarUrl,
            },
          });
        } else if (avatarUrl && user.avatarUrl !== avatarUrl) {
          user = await prisma.user.update({
            where: { id: user.id },
            data: { avatarUrl },
          });
        }
        return done(null, user);
      } catch (e) {
        return done(e);
      }
    }
  )
);
