"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { Loader2 } from "lucide-react";

export default function DashboardEntryPage() {
  const router = useRouter();
  const { user, isHydrated } = useAuthStore();

  useEffect(() => {
    if (!isHydrated) return;

    if (!user) {
      router.push("/login");
      return;
    }

    // Role-based redirection
    switch (user.role) {
      case "ADMIN":
        router.push("/dashboard/admin");
        break;
      case "SELLER":
        router.push("/dashboard/seller");
        break;
      case "AGENT":
        router.push("/dashboard/agent");
        break;
      case "BUYER":
        router.push("/dashboard/orders");
        break;
      default:
        router.push("/");
    }
  }, [user, isHydrated, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="text-center space-y-4">
        <Loader2 className="h-10 w-10 text-primary animate-spin mx-auto" />
        <p className="text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Authenticating Dashboard Access...</p>
      </div>
    </div>
  );
}
