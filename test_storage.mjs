import { initializeApp } from "firebase/app";
import { getStorage, ref, listAll } from "firebase/storage";
import dotenv from "dotenv";
import fs from "fs";

const env = fs.readFileSync(".env.local", "utf8");
const config = {};
env.split("\n").forEach(line => {
  const [key, value] = line.split("=");
  if (key && value) config[key.trim()] = value.trim();
});

const firebaseConfig = {
  apiKey: config.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: config.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: config.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: "wigmart-bd263.appspot.com",
  messagingSenderId: config.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: config.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

async function test() {
  console.log("Testing Storage Bucket:", firebaseConfig.storageBucket);
  try {
    const listRef = ref(storage, "/");
    await listAll(listRef);
    console.log("Success! Bucket is accessible.");
  } catch (err) {
    console.error("Failed to access bucket:", err.code, err.message);
  }
}

test();
