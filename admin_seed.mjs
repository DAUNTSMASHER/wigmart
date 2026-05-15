import admin from "firebase-admin";
import fs from 'fs';
import path from 'path';

// Load Service Account
const serviceAccountPath = path.join(process.cwd(), 'serviceAccountKey.json');
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function seed() {
  console.log("Admin SDK Initialized.");

  console.log("Reading mockData.ts...");
  const mockDataPath = path.join(process.cwd(), 'src', 'data', 'mockData.ts');
  const content = fs.readFileSync(mockDataPath, 'utf8');
  
  // Create a clean JS version of mockData for importing
  const jsContent = content
    .replace(/export interface [^{]+{[^}]+}/g, '') // Remove interfaces
    .replace(/: Product\[\]/g, '')
    .replace('export const MOCK_PRODUCTS =', 'const MOCK_PRODUCTS =')
    + '\nexport { MOCK_PRODUCTS };';
    
  const tempPath = path.join(process.cwd(), 'scratch_admin_seed.mjs');
  fs.writeFileSync(tempPath, jsContent);
  
  const { MOCK_PRODUCTS } = await import('file://' + tempPath);
  
  const productsCol = db.collection("products");
  console.log(`Starting to seed ${MOCK_PRODUCTS.length} products with Admin SDK...`);

  for (const product of MOCK_PRODUCTS) {
    console.log(`Seeding: ${product.name}...`);
    await productsCol.doc(product.id).set({
      ...product,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  }
  
  console.log("Admin Seeding Complete!");
  fs.unlinkSync(tempPath);
  process.exit(0);
}

seed().catch(err => {
  console.error("Admin Seeding Failed:", err);
  process.exit(1);
});
