import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, collection, serverTimestamp } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";
import fs from 'fs';
import path from 'path';

// Load config from .env.local manually
const envPath = path.join(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim();
});

const firebaseConfig = {
  apiKey: env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: "wigmart-bd263.appspot.com",
  messagingSenderId: env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

async function seed() {
  console.log("Authenticating anonymously...");
  await signInAnonymously(auth);
  console.log("Authenticated.");

  console.log("Reading mockData.ts...");
  const mockDataPath = path.join(process.cwd(), 'src', 'data', 'mockData.ts');
  const content = fs.readFileSync(mockDataPath, 'utf8');
  
  // Create a clean JS version of mockData for importing
  const jsContent = content
    .replace(/export interface [^{]+{[^}]+}/g, '') // Remove interfaces
    .replace(/: Product\[\]/g, '')
    .replace('export const MOCK_PRODUCTS =', 'const MOCK_PRODUCTS =')
    + '\nexport { MOCK_PRODUCTS };';
    
  const tempPath = path.join(process.cwd(), 'scratch_seed_data.mjs');
  fs.writeFileSync(tempPath, jsContent);
  
  const { MOCK_PRODUCTS } = await import('file://' + tempPath);
  
  const productsCol = collection(db, "products");
  console.log(`Starting to seed ${MOCK_PRODUCTS.length} products...`);

  for (const product of MOCK_PRODUCTS) {
    console.log(`Seeding: ${product.name}...`);
    await setDoc(doc(productsCol, product.id), {
      ...product,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  
  console.log("Seeding Complete!");
  fs.unlinkSync(tempPath);
  process.exit(0);
}

seed().catch(err => {
  console.error("Seeding Failed:", err);
  process.exit(1);
});
