import { getMessaging, getToken, onMessage, isSupported } from "firebase/messaging";
import app, { db } from "./firebase";
import { doc, updateDoc, arrayUnion } from "firebase/firestore";
import { toast } from "sonner";

const VAPID_KEY = "BCYnuYRttJAjgk8CabAC7xWvWj52pMZUpG4D6NBKYpNF4uMpaeRJ2Vb11AC4XR8pqnUnlsj_39glUrUnlzf95Ko";

export async function requestNotificationPermission(userId: string) {
  if (typeof window === 'undefined' || !app) return null;
  
  try {
    const supported = await isSupported();
    if (!supported) return null;

    const messaging = getMessaging(app);
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      const token = await getToken(messaging, { vapidKey: VAPID_KEY });
      if (token) {
        console.log("FCM Token obtained:", token);
        const userRef = doc(db, "users", userId);
        await updateDoc(userRef, {
          fcmTokens: arrayUnion(token)
        });
        return token;
      }
    }
  } catch (error) {
    console.error("FCM Permission error:", error);
  }
  return null;
}

export async function onForegroundMessage() {
  if (typeof window === 'undefined' || !app) return;

  try {
    const supported = await isSupported();
    if (!supported) return;

    const messaging = getMessaging(app);
    onMessage(messaging, (payload) => {
      console.log("Foreground message received:", payload);
      toast.success(payload.notification?.title || "New Message", {
        description: payload.notification?.body,
      });
    });
  } catch (error) {
    console.error("FCM Foreground listener error:", error);
  }
}
