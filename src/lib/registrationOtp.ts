import { createHmac, randomInt } from "crypto";

export const REGISTRATION_OTP_COLLECTION = "registration_otps";

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function registrationOtpDocId(email: string) {
  return normalizeEmail(email).replace(/\//g, "_");
}

function otpPepper(): string {
  const p = process.env.OTP_PEPPER;
  if (p && p.length >= 16) return p;
  if (process.env.NODE_ENV !== "production") {
    return "dev-only-otp-pepper-min-16-chars";
  }
  throw new Error(
    "Set OTP_PEPPER in the environment (at least 16 characters) to hash registration OTPs in production."
  );
}

export function generateOtpCode(): string {
  return randomInt(100000, 1000000).toString();
}

export function hashRegistrationOtp(email: string, code: string): string {
  return createHmac("sha256", otpPepper())
    .update(`${normalizeEmail(email)}:${code}`)
    .digest("hex");
}
