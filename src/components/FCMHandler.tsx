"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { requestNotificationPermission, onForegroundMessage } from "@/lib/fcm";

export default function FCMHandler() {
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      // Small delay to ensure browser is ready
      const timer = setTimeout(() => {
        requestNotificationPermission(user.id);
        onForegroundMessage();
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, user?.id]);

  return null;
}
