import { Router } from "express";
import passport from "passport";
import { validate } from "../middlewares/validate.js";
import { requireAuth } from "../middlewares/auth.js";
import {
  registerSchema,
  loginSchema,
  forgotSchema,
  resetSchema,
  profileUpdateSchema,
} from "../validations/auth.yup.js";
import * as Auth from "../controllers/auth.controller.js";
import { env } from "../config/env.js";
import { uploadAvatarFile } from "../middlewares/upload.js";

const r = Router();

/**
 * @openapi
 * /auth/register:
 *   post:
 *     summary: Register user (sends verification email)
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/RegisterInput' }
 *     responses:
 *       201: { description: Verification email sent }
 *       409: { description: Email already in use }
 *       422: { description: Validation error }
 */
r.post("/register", validate(registerSchema), Auth.register);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Login with email/password (requires verified email)
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/LoginInput' }
 *     responses:
 *       200: { description: OK (cookies set) }
 *       403: { description: Email not verified (verification link re-sent) }
 *       401: { description: Invalid credentials }
 *       422: { description: Validation error }
 */
r.post("/login", validate(loginSchema), Auth.login);

/**
 * @openapi
 * /auth/verify-email:
 *   get:
 *     summary: Verify email via token (redirects to frontend)
 *     tags: [Auth]
 *     parameters:
 *       - in: query
 *         name: token
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       302: { description: Redirect to FRONTEND_URL/auth/verified }
 *       400: { description: Invalid/expired token }
 */
r.get("/verify-email", Auth.verifyEmail);

/**
 * @openapi
 * /auth/forgot-password:
 *   post:
 *     summary: Send password reset email
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ForgotInput' }
 *     responses:
 *       200: { description: Always returns success message }
 *       422: { description: Validation error }
 */
r.post("/forgot-password", validate(forgotSchema), Auth.forgotPassword);

/**
 * @openapi
 * /auth/reset-password:
 *   post:
 *     summary: Reset password with token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ResetInput' }
 *     responses:
 *       200: { description: Password updated }
 *       400: { description: Invalid/expired token }
 *       422: { description: Validation error }
 */
r.post("/reset-password", validate(resetSchema), Auth.resetPassword);

/**
 * @openapi
 * /auth/signout:
 *   post:
 *     summary: Clear auth cookies
 *     tags: [Auth]
 *     responses:
 *       200: { description: Signed out }
 */
r.post("/signout", Auth.signout);

/**
 * @openapi
 * /auth/me:
 *   get:
 *     summary: Get current user
 *     tags: [Auth]
 *     security: [{ cookieAuth: [] }]
 *     responses:
 *       200: { description: OK }
 *       401: { description: Unauthorized }
 */
r.get("/me", requireAuth, Auth.me);

// Google OAuth
r.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
r.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${env.FRONTEND_URL}/auth/status/failure`,
  }),
  (req, res) => {
    import("../utils/jwt.js").then(({ setAuthCookies }) => {
      setAuthCookies(res, req.user);
      res.redirect(`${env.FRONTEND_URL}/auth/status/success`);
    });
  }
);

// GitHub OAuth
r.get("/github", passport.authenticate("github", { scope: ["user:email"] }));
r.get(
  "/github/callback",
  passport.authenticate("github", {
    session: false,
    failureRedirect: `${env.FRONTEND_URL}/auth/status/failure`,
  }),
  (req, res) => {
    import("../utils/jwt.js").then(({ setAuthCookies }) => {
      setAuthCookies(res, req.user);
      res.redirect(`${env.FRONTEND_URL}/auth/status/success`);
    });
  }
);


/**
 * @openapi
 * /auth/profile:
 *   patch:
 *     summary: Update profile (fullName, avatarUrl, avatarPublicId)
 *     tags: [Auth]
 *     security: [{ cookieAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName: { type: string, example: "Ahsan Ali" }
 *               avatarUrl: { type: string, example: "https://res.cloudinary.com/xxx/image/upload/v1725/.../user_123.jpg" }
 *               avatarPublicId: { type: string, example: "xavinex/avatars/user_123" }
 *     responses:
 *       200: { description: Updated }
 *       401: { description: Unauthorized }
 */
r.patch(
  "/profile",
  requireAuth,
  validate(profileUpdateSchema),
  Auth.updateProfile
);
 
/**
 * @openapi
 * /auth/profile/avatar:
 *   post:
 *     summary: Upload & set profile avatar (server-side upload to Cloudinary)
 *     tags: [Auth]
 *     security: [{ cookieAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *                 description: Image file (jpeg/png/webp), max 5MB
 *     responses:
 *       200: { description: Avatar updated }
 *       401: { description: Unauthorized }
 *       422: { description: Validation error }
 */
r.post("/profile/avatar", requireAuth, uploadAvatarFile, Auth.uploadAvatar);


export default r;
