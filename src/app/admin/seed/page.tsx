"use client";

import { useState } from "react";
import { seedFirestore } from "@/lib/firebaseUtils";
import { Database, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";

export default function SeedPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSeed = async () => {
    setStatus("loading");
    try {
      await seedFirestore();
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-border shadow-deep text-center space-y-6">
        <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto text-primary">
          <Database className="h-8 w-8" />
        </div>
        
        <div>
          <h1 className="text-2xl font-bold text-secondary">Database Seeding</h1>
          <p className="text-sm text-foreground/60 mt-2">Migrate your mock products and initial system data to Firestore.</p>
        </div>

        {status === "idle" && (
          <button 
            onClick={handleSeed}
            className="w-full fintech-button bg-primary text-white py-4 shadow-medium hover:bg-primary-dark"
          >
            Start Migration
          </button>
        )}

        {status === "loading" && (
          <div className="py-4 space-y-3">
            <Loader2 className="h-8 w-8 text-primary animate-spin mx-auto" />
            <p className="text-xs font-bold text-primary uppercase tracking-widest">Processing Collections...</p>
          </div>
        )}

        {status === "success" && (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3 text-green-600 text-sm font-medium">
               <CheckCircle2 className="h-5 w-5" /> All products migrated successfully!
            </div>
            <a href="/products" className="block text-sm font-bold text-primary hover:underline">View Marketplace</a>
          </div>
        )}

        {status === "error" && (
          <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-3 text-red-600 text-sm font-medium">
             <AlertTriangle className="h-5 w-5" /> Migration failed. Check console for details.
          </div>
        )}

        <div className="pt-4 border-t border-border">
          <p className="text-[10px] text-foreground/40 leading-relaxed uppercase font-bold tracking-widest">
            This action will populate the "products" collection in your Firebase project: wigmart-bd263.
          </p>
        </div>
      </div>
    </div>
  );
}
