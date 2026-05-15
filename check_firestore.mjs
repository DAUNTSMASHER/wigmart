import admin from "firebase-admin";
import fs from 'fs';
import path from 'path';

// Load Service Account
const serviceAccountPath = path.join(process.cwd(), 'serviceAccountKey.json');
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

// Initialize Admin SDK
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

async function check() {
  console.log(`\x1b[36mChecking Firestore with Admin SDK...\x1b[0m`);
  
  try {
    const productsRef = db.collection("products");
    const snapshot = await productsRef.limit(5).get();
    
    console.log(`\x1b[32mSuccessfully connected to Firestore.\x1b[0m`);
    console.log(`Total Products found in sample: ${snapshot.size}`);
    
    snapshot.forEach(doc => {
      console.log(` - [\x1b[33m${doc.id}\x1b[0m] Name: ${doc.data().name}`);
    });

    const usersRef = db.collection("users");
    const userCount = await usersRef.count().get();
    console.log(`Total Registered Users: ${userCount.data().count}`);

  } catch (error) {
    console.error(`\x1b[31mFirestore Error:\x1b[0m`, error.message);
  }
  
  process.exit(0);
}

check().catch(console.error);
