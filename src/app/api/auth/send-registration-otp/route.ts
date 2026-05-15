import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminApp } from "@/lib/firebaseAdminServer";
import {
  generateOtpCode,
  hashRegistrationOtp,
  normalizeEmail,
  registrationOtpDocId,
  REGISTRATION_OTP_COLLECTION,
} from "@/lib/registrationOtp";
import { sendRegistrationOtpEmail } from "@/lib/sendRegistrationOtpEmail";

export const runtime = "nodejs";

const bodySchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(120),
  role: z.enum(["BUYER", "SELLER", "AGENT"]),
});

const RESEND_COOLDOWN_MS = 60_000;

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const { email, name, role } = parsed.data;
    const norm = normalizeEmail(email);
    const admin = getAdminApp();

    try {
      await admin.auth().getUserByEmail(norm);
      return NextResponse.json(
        { error: "An account with this email already exists. Try signing in." },
        { status: 409 }
      );
    } catch (e: unknown) {
      const code = (e as { code?: string }).code;
      if (code !== "auth/user-not-found") throw e;
    }

    const db = admin.firestore();
    const docId = registrationOtpDocId(norm);
    const ref = db.collection(REGISTRATION_OTP_COLLECTION).doc(docId);
    const existing = await ref.get();

    if (existing.exists) {
      const prev = existing.data();
      const last = prev?.lastSentAt as { toMillis: () => number } | undefined;
      if (last && typeof last.toMillis === "function") {
        const elapsed = Date.now() - last.toMillis();
        if (elapsed < RESEND_COOLDOWN_MS) {
          const waitSec = Math.ceil((RESEND_COOLDOWN_MS - elapsed) / 1000);
          return NextResponse.json(
            { error: `Please wait ${waitSec}s before requesting another code.` },
            { status: 429 }
          );
        }
      }
    }

    const code = generateOtpCode();
    const codeHash = hashRegistrationOtp(norm, code);

    await ref.set(
      {
        codeHash,
        expiresAt: admin.firestore.Timestamp.fromMillis(Date.now() + 10 * 60 * 1000),
        name,
        role,
        attempts: 0,
        lastSentAt: admin.firestore.FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

    try {
      await sendRegistrationOtpEmail(norm, code, name);
    } catch (emailErr) {
      await ref.delete();
      throw emailErr;
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[send-registration-otp]", err);
    const message = err instanceof Error ? err.message : "Failed to send verification email.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
