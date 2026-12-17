import "server-only";
import nodemailer from "nodemailer";
import { APP_CONFIG } from "@/lib/config";
import { logger } from "@/lib/logger";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function wrapEmailLayout(title, bodyHtml) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #111827;">
      <h2 style="margin-bottom: 16px;">${escapeHtml(title)}</h2>
      ${bodyHtml}
      <hr style="margin: 24px 0; border: none; border-top: 1px solid #e5e7eb;" />
      <p style="font-size: 12px; color: #6b7280;">${escapeHtml(APP_CONFIG.name)}</p>
    </div>
  `.trim();
}

let cachedSmtpTransporter = null;
let cachedSmtpSignature = "";

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT) || 587;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  return { host, port, secure, user, pass };
}

function getSmtpTransporter(smtp) {
  const signature = `${smtp.host}:${smtp.port}:${smtp.secure}:${smtp.user}`;
  if (!cachedSmtpTransporter || cachedSmtpSignature !== signature) {
    cachedSmtpTransporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });
    cachedSmtpSignature = signature;
  }

  return cachedSmtpTransporter;
}

async function sendViaResend({ apiKey, from, to, subject, html, text }) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, html, text }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    logger.error("Email delivery failed", { subject, status: response.status, errorText });
    throw new Error("Unable to send email.");
  }

  const data = await response.json();
  return { delivered: true, provider: "resend", id: data.id };
}

async function sendViaSmtp({ smtp, from, to, subject, html, text }) {
  try {
    const transporter = getSmtpTransporter(smtp);
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      html,
      text,
    });
    return { delivered: true, provider: "smtp", id: info.messageId };
  } catch (error) {
    logger.error("SMTP email delivery failed", {
      subject,
      message: error?.message || "Unknown SMTP error",
    });
    throw new Error("Unable to send email.");
  }
}

export async function sendEmail({ to, subject, html, text }) {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const smtp = getSmtpConfig();
  const configuredFrom = process.env.EMAIL_FROM?.trim();

  if (resendApiKey) {
    const from = configuredFrom || `${APP_CONFIG.name} <noreply@example.com>`;
    return sendViaResend({ apiKey: resendApiKey, from, to, subject, html, text });
  }

  if (smtp) {
    const from = configuredFrom || `${APP_CONFIG.name} <${smtp.user}>`;
    return sendViaSmtp({ smtp, from, to, subject, html, text });
  }

  logger.info("Email skipped (no email provider configured)", { subject });
  if (process.env.NODE_ENV !== "production" && text) {
    console.info(`\n[Dev Email Preview] ${subject}\n${text}\n`);
  }
  return { delivered: false, provider: "console" };
}

export async function sendVerificationEmail({ to, name, verificationUrl }) {
  const safeName = escapeHtml(name || "User");
  const safeUrl = escapeHtml(verificationUrl);
  const subject = `Verify your email - ${APP_CONFIG.name}`;
  const html = wrapEmailLayout(
    "Verify Your Email Address",
    `
      <p>Hi ${safeName},</p>
      <p>Please verify your email address by clicking the link below:</p>
      <p><a href="${safeUrl}" style="display: inline-block; padding: 10px 18px; background: #111827; color: #ffffff; text-decoration: none; border-radius: 6px;">Verify Email</a></p>
      <p style="font-size: 13px; color: #4b5563;">If you did not create an account, you can ignore this email.</p>
    `
  );
  const text = `Hi ${name || "User"}, verify your email here: ${verificationUrl}`;
  return sendEmail({ to, subject, html, text });
}

export async function sendPasswordResetEmail({ to, name, resetUrl }) {
  const safeName = escapeHtml(name || "User");
  const safeUrl = escapeHtml(resetUrl);
  const subject = `Reset your password - ${APP_CONFIG.name}`;
  const html = wrapEmailLayout(
    "Reset Your Password",
    `
      <p>Hi ${safeName},</p>
      <p>We received a request to reset your password. Click the button below to continue:</p>
      <p><a href="${safeUrl}" style="display: inline-block; padding: 10px 18px; background: #111827; color: #ffffff; text-decoration: none; border-radius: 6px;">Reset Password</a></p>
      <p style="font-size: 13px; color: #4b5563;">If you did not request a password reset, no action is required.</p>
    `
  );
  const text = `Hi ${name || "User"}, reset your password here: ${resetUrl}`;
  return sendEmail({ to, subject, html, text });
}

export async function sendNotificationEmail({ to, name, title, message }) {
  const safeName = escapeHtml(name || "User");
  const safeMessage = escapeHtml(message);
  const subject = `${title} - ${APP_CONFIG.name}`;
  const html = wrapEmailLayout(
    title,
    `
      <p>Hi ${safeName},</p>
      <p>${safeMessage}</p>
    `
  );
  const text = `Hi ${name || "User"}, ${message}`;
  return sendEmail({ to, subject, html, text });
}
