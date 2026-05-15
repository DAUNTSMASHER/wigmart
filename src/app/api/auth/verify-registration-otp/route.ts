import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminApp } from "@/lib/firebaseAdminServer";
import {
  hashRegistrationOtp,
  normalizeEmail,
  registrationOtpDocId,
  REGISTRATION_OTP_COLLECTION,
} from "@/lib/registrationOtp";

export const runtime = "nodejs";

const bodySchema = z.object({
  email: z.string().email(),
  code: z.string().regex(/^\d{6}$/),
  password: z.string().min(8).max(128),
});

const MAX_ATTEMPTS = 8;

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Use a valid email, 6-digit code, and a password of at least 8 characters." },
        { status: 400 }
      );
    }

    const { email, code, password } = parsed.data;
    const norm = normalizeEmail(email);
    const admin = getAdminApp();
    const db = admin.firestore();
    const ref = db.collection(REGISTRATION_OTP_COLLECTION).doc(registrationOtpDocId(norm));
    const snap = await ref.get();

    if (!snap.exists) {
      return NextResponse.json(
        { error: "No pending verification for this email. Request a new code." },
        { status: 400 }
      );
    }

    const data = snap.data()!;
    const exp = data.expiresAt as { toMillis?: () => number } | undefined;
    const expiresAt = typeof exp?.toMillis === "function" ? exp.toMillis() : 0;
    if (Date.now() > expiresAt) {
      await ref.delete();
      return NextResponse.json({ error: "This code has expired. Request a new one." }, { status: 400 });
    }

    const attempts = (data.attempts as number) ?? 0;
    if (attempts >= MAX_ATTEMPTS) {
      await ref.delete();
      return NextResponse.json(
        { error: "Too many incorrect attempts. Start registration again." },
        { status: 429 }
      );
    }

    const expectedHash = data.codeHash as string;
    const actualHash = hashRegistrationOtp(norm, code);
    if (actualHash !== expectedHash) {
      await ref.update({ attempts: attempts + 1 });
      return NextResponse.json({ error: "Invalid verification code." }, { status: 400 });
    }

    const name = data.name as string;
    const role = data.role as "BUYER" | "SELLER" | "AGENT";

    let userRecord;
    try {
      userRecord = await admin.auth().createUser({
        email: norm,
        password,
        displayName: name,
        emailVerified: true,
      });
    } catch (e: unknown) {
      const err = e as { code?: string; message?: string };
      if (err.code === "auth/email-already-exists") {
        return NextResponse.json(
          { error: "This email is already registered. Try signing in." },
          { status: 409 }
        );
      }
      throw e;
    }

    await db
      .collection("users")
      .doc(userRecord.uid)
      .set({
        name,
        role,
        email: norm,
        createdAt: new Date().toISOString(),
      });

    await ref.delete();

    const customToken = await admin.auth().createCustomToken(userRecord.uid);

    return NextResponse.json({ customToken });
  } catch (err) {
    console.error("[verify-registration-otp]", err);
    const message = err instanceof Error ? err.message : "Could not complete registration.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
