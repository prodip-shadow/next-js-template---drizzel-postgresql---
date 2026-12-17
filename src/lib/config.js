export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "Next JS Template",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
};

export const AUTH_CONFIG = {
  /**
   * Single central switch for Email Verification.
   * `false`: Disable verification completely (users are verified on registration).
   * `true`: Enable verification tokens, emails, verification links, and login restriction.
   */
  requireEmailVerification: false,

  sessionCookieName: "template",
  sessionDurationMs: 7 * 24 * 60 * 60 * 1000, // 7 days
  passwordConfirmationDurationMs: 15 * 60 * 1000, // 15 minutes
  emailVerificationTokenDurationMs: 24 * 60 * 60 * 1000, // 24 hours
  passwordResetTokenDurationMs: 60 * 60 * 1000, // 1 hour
  twoFactorIssuer: process.env.NEXT_PUBLIC_APP_NAME || "Next JS Template",
};

export const RATE_LIMIT_CONFIG = {
  enabled: process.env.NODE_ENV === "production",
  loginMaxAttempts: 5,
  loginIpMaxAttempts: 20,
  loginWindowMs: 15 * 60 * 1000, // 15 minutes
  loginLockoutMs: 15 * 60 * 1000, // 15 minutes
  registerMaxAttempts: 5,
  registerWindowMs: 60 * 60 * 1000, // 1 hour
  registerLockoutMs: 30 * 60 * 1000, // 30 minutes
  emailActionMaxAttempts: 5,
  emailActionWindowMs: 15 * 60 * 1000, // 15 minutes
  emailActionLockoutMs: 15 * 60 * 1000, // 15 minutes
  passwordCheckMaxAttempts: 5,
  passwordCheckWindowMs: 15 * 60 * 1000, // 15 minutes
  passwordCheckLockoutMs: 15 * 60 * 1000, // 15 minutes
};

export const STORAGE_CONFIG = {
  uploadDir: "public/uploads",
  publicPrefix: "/uploads",
  defaultFolder: "avatars",
  cloudinaryFolderPrefix: process.env.CLOUDINARY_FOLDER || "template",
  maxImageSizeBytes: 2 * 1024 * 1024, // 2 MB
  allowedImageMimeTypes: ["image/jpeg", "image/png", "image/webp"],
};

export const APPEARANCE_THEMES = ["light", "dark", "system"];

export const UI_CONFIG = {
  /**
   * Single central switch for Suspense loading fallbacks (skeletons / spinners).
   * `true`: Show loading skeletons/spinners while routes or async sections stream.
   * `false`: Keep Suspense boundaries active for Next.js `cacheComponents`, but render no fallback UI (`null`).
   */
  enableSuspenseFallback: true,
};
