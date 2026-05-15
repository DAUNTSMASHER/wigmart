import { readFileSync } from "fs";
import { join } from "path";
import admin from "firebase-admin";

function loadLocalServiceAccount(): admin.ServiceAccount | null {
  try {
    const p = join(process.cwd(), "serviceAccountKey.json");
    const raw = readFileSync(p, "utf-8");
    return JSON.parse(raw) as admin.ServiceAccount;
  } catch {
    return null;
  }
}

/**
 * Firebase Admin for API routes only (never import from Client Components).
 * Vercel / production: set `FIREBASE_SERVICE_ACCOUNT_JSON` to the full JSON of a service account key.
 * Local: optional `serviceAccountKey.json` at the project root (read at runtime, not bundled).
 */
export function getAdminApp(): typeof admin {
  if (admin.apps.length > 0) return admin;

  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const databaseURL = "https://wigmart-bd263-default-rtdb.asia-southeast1.firebasedatabase.app";

  if (json) {
    const parsed = JSON.parse(json) as admin.ServiceAccount;
    admin.initializeApp({
      credential: admin.credential.cert(parsed),
      databaseURL: databaseURL,
    });
    return admin;
  }

  const local = loadLocalServiceAccount();
  if (local) {
    admin.initializeApp({ 
      credential: admin.credential.cert(local),
      databaseURL: databaseURL,
    });
    return admin;
  }

  throw new Error(
    "Firebase Admin is not configured. Set FIREBASE_SERVICE_ACCOUNT_JSON (recommended on Vercel) or add a valid serviceAccountKey.json at the project root."
  );
}
