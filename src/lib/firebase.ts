import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
let app;
try {
  if (getApps().length === 0) {
    if (!firebaseConfig.apiKey) {
      console.warn("Firebase API Key is missing. Check your .env.local file.");
    } else {
      app = initializeApp(firebaseConfig);
    }
  } else {
    app = getApps()[0];
  }
} catch (error) {
  console.error("Firebase initialization failed:", error);
}

// Provide safe fallbacks for build time and SSR
export const auth = typeof window !== 'undefined' && app ? getAuth(app) : undefined;
export const db = app ? getFirestore(app) : undefined;
export const storage = typeof window !== 'undefined' && app ? getStorage(app) : undefined;
export default app;
