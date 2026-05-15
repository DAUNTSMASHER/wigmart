import { initializeApp } from "firebase/app";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirestore, doc, updateDoc, collection, getDocs } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";
import fs from "fs";
import path from "path";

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
const storage = getStorage(app);
const db = getFirestore(app);

async function uploadFolder(folderPath, storagePath) {
  const items = fs.readdirSync(folderPath);
  const urls = {};

  for (const item of items) {
    const fullPath = path.join(folderPath, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      const subFolderUrls = await uploadFolder(fullPath, `${storagePath}/${item}`);
      Object.assign(urls, subFolderUrls);
    } else if (item.match(/\.(jpg|jpeg|png|webp|JPG|PNG)$/)) {
      const fileBuffer = fs.readFileSync(fullPath);
      const fileRef = ref(storage, `${storagePath}/${item}`);
      
      console.log(`Uploading ${item}...`);
      await uploadBytes(fileRef, fileBuffer, {
        contentType: item.endsWith('.png') || item.endsWith('.PNG') ? 'image/png' : 'image/jpeg'
      });
      const downloadURL = await getDownloadURL(fileRef);
      urls[`/${storagePath}/${item}`] = downloadURL;
      console.log(`Uploaded ${item} -> ${downloadURL}`);
    }
  }
  return urls;
}

async function migrate() {
  console.log("Starting Image Migration to Firebase Storage...");
  
  const auth = getAuth(app);
  await signInAnonymously(auth);
  console.log("Authenticated anonymously.");
  
  // 1. Upload all images from public/models
  const publicModelsPath = path.join(process.cwd(), "public", "models");
  const urlMap = await uploadFolder(publicModelsPath, "models");

  console.log("\n--- Update Firestore ---");

  // 2. Fetch all products from Firestore
  const productsCol = collection(db, "products");
  const querySnapshot = await getDocs(productsCol);

  for (const productDoc of querySnapshot.docs) {
    const data = productDoc.data();
    const oldImages = data.images || [];
    const newImages = oldImages.map(img => urlMap[img] || img);

    console.log(`Updating Product ${data.name}...`);
    await updateDoc(doc(db, "products", productDoc.id), {
      images: newImages
    });
  }

  console.log("\nMigration Complete!");
  process.exit(0);
}

migrate().catch(err => {
  console.error(err);
  process.exit(1);
});
