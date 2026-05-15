import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
  arrayUnion,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { MOCK_PRODUCTS, type Product } from "@/data/mockData";

export { db } from "@/lib/firebase";

function catalogFallback(): Product[] {
  return MOCK_PRODUCTS;
}

async function getRandomAgent() {
  // Hardcoded verified agent IDs for immediate assignment if live query fails or is empty
  const FALLBACK_AGENTS = ["agent_001", "agent_002", "agent_003"];
  
  try {
    if (!db) return "system_agent";
    const q = query(collection(db, "users"), where("role", "==", "AGENT"));
    const snap = await getDocs(q);
    
    if (snap.empty) {
      console.log("No live agents found, using fallback pool.");
      return FALLBACK_AGENTS[Math.floor(Math.random() * FALLBACK_AGENTS.length)];
    }
    
    const agents = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    const randomAgent = agents[Math.floor(Math.random() * agents.length)];
    return (randomAgent as any).id || FALLBACK_AGENTS[0];
  } catch (error) {
    console.warn("Agent pool query interrupted, activating fallback node:", error);
    return FALLBACK_AGENTS[Math.floor(Math.random() * FALLBACK_AGENTS.length)];
  }
}

export async function getAllProducts(): Promise<Product[]> {
  if (!db) {
    console.warn("[firebaseUtils] Firestore is not initialized; serving bundled catalog.");
    return catalogFallback();
  }
  const snap = await getDocs(collection(db, "products"));
  if (snap.empty) {
    return catalogFallback();
  }
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, "id">) }));
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!db) {
    return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
  }
  const refDoc = doc(db, "products", id);
  const snap = await getDoc(refDoc);
  if (!snap.exists()) {
    return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
  }
  return { id: snap.id, ...(snap.data() as Omit<Product, "id">) };
}

export async function updateProduct(
  productId: string,
  partial: Partial<Pick<Product, "name" | "description" | "category" | "images" | "variants">>
) {
  if (!db) throw new Error("Firebase is not configured.");
  await updateDoc(doc(db, "products", productId), partial as Record<string, unknown>);
}

export async function uploadProductImage(productId: string, file: File): Promise<string> {
  if (!storage) throw new Error("Firebase Storage is not configured.");
  const safeName = file.name.replace(/[^\w.\-]+/g, "_");
  const objectRef = ref(storage, `products/${productId}/${Date.now()}_${safeName}`);
  await uploadBytes(objectRef, file);
  return getDownloadURL(objectRef);
}

export async function seedFirestore(): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  const batch = writeBatch(db);
  for (const product of MOCK_PRODUCTS) {
    const refDoc = doc(db, "products", product.id);
    batch.set(refDoc, { ...product });
  }
  await batch.commit();
}

export async function createOrder(orderData: {
  buyerId: string;
  buyerName: string;
  items: Array<{
    productId: string;
    name: string;
    variantId: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  requestedPrice?: number;
  shippingAddress: string;
  city: string;
  country: string;
  phone: string;
  postalCode: string;
  paymentMethod: string;
}) {
  if (!db) throw new Error("Firebase is not configured.");
  
  const agentId = await getRandomAgent();
  const data = {
    ...orderData,
    agentId,
    status: "inquiry_pending",
    negotiationHistory: [
      {
        type: "buyer_request",
        price: orderData.requestedPrice || orderData.totalAmount,
        timestamp: new Date(),
        note: "Initial inquiry submitted"
      }
    ],
    createdAt: serverTimestamp(),
  };
  
  const docRef = await addDoc(collection(db, "orders"), data);
  return { id: docRef.id, ...data };
}

export async function getAgentName(agentId: string) {
  try {
    if (!db || agentId === "system_agent") return "Global Supply Agent";
    const snap = await getDoc(doc(db, "users", agentId));
    if (snap.exists()) {
      return (snap.data() as any).name || "Global Supply Agent";
    }
    return "Global Supply Agent";
  } catch (error) {
    console.warn("Failed to fetch agent name:", error);
    return "Global Supply Agent";
  }
}

export async function getPendingOrders() {
  if (!db) {
    console.warn("[firebaseUtils] Firestore is not initialized; no pending orders.");
    return [];
  }
  const q = query(collection(db, "orders"), where("status", "==", "pending_verification"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Array<{
    id: string;
    buyerName: string;
    totalAmount: number;
    paymentMethod: string;
    status?: string;
  }>;
}

export async function getOrdersAwaitingShipment() {
  if (!db) {
    console.warn("[firebaseUtils] Firestore is not initialized; no shipment queue.");
    return [];
  }
  const q = query(collection(db, "orders"), where("status", "==", "shipped_ready"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Array<{
    id: string;
    buyerName: string;
    totalAmount: number;
    status?: string;
    shippingAddress?: string;
  }>;
}

export async function verifyOrderPayment(orderId: string): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  await updateDoc(doc(db, "orders", orderId), {
    status: "shipped_ready",
    paymentVerifiedAt: serverTimestamp(),
    negotiationHistory: arrayUnion({
      type: "admin_verification",
      timestamp: new Date(),
      note: "Payment verified by administrator"
    })
  });
}

export async function shipOrder(orderId: string, trackingNumber: string): Promise<void> {
  if (!db) throw new Error("Firebase is not configured.");
  const orderRef = doc(db, "orders", orderId);
  const orderSnap = await getDoc(orderRef);
  if (!orderSnap.exists()) throw new Error("Order not found.");

  const order = orderSnap.data() as {
    items?: Array<{ productId: string; variantId: string; quantity?: number }>;
  };

  const batch = writeBatch(db);
  batch.update(orderRef, {
    status: "shipped",
    trackingNumber,
    shippedAt: serverTimestamp(),
    negotiationHistory: arrayUnion({
      type: "agent_shipment",
      timestamp: new Date(),
      note: `Order shipped with tracking: ${trackingNumber}`
    })
  });

  for (const item of order.items ?? []) {
    const productRef = doc(db, "products", item.productId);
    const productSnap = await getDoc(productRef);
    if (!productSnap.exists()) continue;
    const data = productSnap.data() as Product;
    const qty = item.quantity ?? 1;
    const variants = (data.variants ?? []).map((v) =>
      v.id === item.variantId ? { ...v, stock: Math.max(0, v.stock - qty) } : v
    );
    batch.update(productRef, { variants });
  }

  await batch.commit();
}

export async function getUserOrders(userId: string) {
  if (!db) {
    console.warn("[firebaseUtils] Firestore is not initialized; no user orders.");
    return [];
  }
  const q = query(
    collection(db, "orders"), 
    where("buyerId", "==", userId)
  );
  const snap = await getDocs(q);
  
  const orders = await Promise.all(snap.docs.map(async (d) => {
    const data = d.data();
    let agentName = "Global Supply Agent";
    if (data.agentId && data.agentId !== "system_agent") {
      const agentSnap = await getDoc(doc(db, "users", data.agentId));
      if (agentSnap.exists()) {
        agentName = (agentSnap.data() as any).name || agentName;
      }
    }
    return { 
      id: d.id, 
      ...data,
      agentName,
      date: data.createdAt?.toDate().toLocaleDateString() || "Recently"
    };
  }));

  return orders;
}

export async function getSellerInventory(sellerId: string) {
  if (!db) {
    console.warn("[firebaseUtils] Firestore is not initialized; returning mock subset.");
    return MOCK_PRODUCTS.filter(p => p.sellerId === sellerId);
  }
  const q = query(
    collection(db, "products"), 
    where("sellerId", "==", sellerId)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Product[];
}

export async function addNewProduct(productData: Omit<Product, "id">) {
  if (!db) throw new Error("Firebase is not configured.");
  return addDoc(collection(db, "products"), {
    ...productData,
    createdAt: serverTimestamp(),
  });
}

// Messaging Utilities
export async function startConversation(participantIds: string[], participantNames: string[]) {
  if (!db) throw new Error("Firebase is not configured.");
  
  // Check if conversation already exists
  const q = query(
    collection(db, "conversations"),
    where("participants", "array-contains", participantIds[0])
  );
  const snap = await getDocs(q);
  const existing = snap.docs.find(d => {
    const data = d.data();
    return participantIds.every(p => data.participants.includes(p));
  });

  if (existing) return existing.id;

  const docRef = await addDoc(collection(db, "conversations"), {
    participants: participantIds,
    participantNames: participantNames,
    lastMessage: "",
    updatedAt: serverTimestamp(),
  });
  
  return docRef.id;
}

export async function sendChatMessage(conversationId: string, senderId: string, text: string) {
  if (!db) throw new Error("Firestore not initialized");
  
  const conversationRef = doc(db, "conversations", conversationId);
  const conversationSnap = await getDoc(conversationRef);
  
  if (!conversationSnap.exists()) throw new Error("Conversation not found");
  
  const participants = conversationSnap.data().participants as string[];
  const unreadUpdates: any = {
    lastMessage: text,
    updatedAt: serverTimestamp(),
  };
  
  // Increment unread count for everyone except the sender
  participants.forEach(pid => {
    if (pid !== senderId) {
      unreadUpdates[`unreadCount.${pid}`] = increment(1);
    }
  });

  // 1. Add Message
  await addDoc(collection(db, "conversations", conversationId, "messages"), {
    senderId,
    text,
    createdAt: serverTimestamp(),
  });

  // 2. Update Conversation Metadata
  await updateDoc(conversationRef, unreadUpdates);
}
