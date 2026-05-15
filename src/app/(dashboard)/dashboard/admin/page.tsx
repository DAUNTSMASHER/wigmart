"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  DollarSign, 
  ShoppingBag, 
  TrendingUp, 
  Users,
  CheckCircle2,
  Clock,
  AlertCircle,
  Database,
  Loader2,
  XCircle,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { seedFirestore, db, verifyOrderPayment } from "@/lib/firebaseUtils";
import { collection, query, where, onSnapshot, updateDoc, doc, arrayUnion, serverTimestamp } from "firebase/firestore";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [pendingOrders, setPendingOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Listener for orders awaiting admin verification
    const q = query(
      collection(db, "orders"),
      where("status", "==", "pending_verification")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      setPendingOrders(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleVerify = async (orderId: string) => {
    try {
      await verifyOrderPayment(orderId);
      toast.success("Payment Verified", {
        description: "Order moved to global shipment queue."
      });
    } catch (err: any) {
      toast.error("Verification Failed: " + err.message);
    }
  };

  const handleReject = async (orderId: string) => {
    const reason = prompt("Enter rejection reason (this will be sent to the buyer):");
    if (reason === null) return;

    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, {
        status: "awaiting_payment",
        negotiationHistory: arrayUnion({
          type: "admin_rejection",
          timestamp: new Date(),
          note: `Payment proof rejected: ${reason}`
        }),
        updatedAt: serverTimestamp()
      });
      toast.warning("Payment Rejected", {
        description: "Buyer has been notified to re-submit payment proof."
      });
    } catch (err: any) {
      toast.error("Action Failed: " + err.message);
    }
  };

  const handleSeed = async () => {
    if (!confirm("Re-sync marketplace data? This will restore default product inventory.")) return;
    setIsSeeding(true);
    try {
      await seedFirestore();
      toast.success("Marketplace Synced");
    } catch (error: any) {
      toast.error("Sync Failed: " + error.message);
    } finally {
      setIsSeeding(false);
    }
  };

  const stats = [
    { name: "Total Volume", value: "$524,000", icon: DollarSign, trend: "+12.5%", color: "bg-blue-600" },
    { name: "Active RFQs", value: "18", icon: ShoppingBag, trend: "+4", color: "bg-primary" },
    { name: "Agent Payouts", value: "$12,400", icon: Clock, trend: "Pending", color: "bg-orange-500" },
    { name: "B2B Partners", value: "248", icon: Users, trend: "+12", color: "bg-secondary" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Executive Control</h3>
            <p className="text-foreground/50 font-medium italic mt-1">Platform-wide oversight and financial verification.</p>
          </div>
          <button 
            onClick={handleSeed}
            disabled={isSeeding}
            className="fintech-button bg-secondary text-white shadow-deep flex items-center gap-3 px-8"
          >
            {isSeeding ? <Loader2 className="h-5 w-5 animate-spin" /> : <Database className="h-5 w-5" />}
            {isSeeding ? "Syncing..." : "Restore Inventory"}
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] border border-border shadow-soft group hover:border-primary/20 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={cn("p-4 rounded-2xl text-white shadow-medium", stat.color)}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <span className={cn(
                  "text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full",
                  stat.trend.startsWith('+') ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"
                )}>
                  {stat.trend}
                </span>
              </div>
              <h4 className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">{stat.name}</h4>
              <p className="text-3xl font-black text-secondary mt-2 tracking-tighter">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Pending Verification */}
          <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-border shadow-deep overflow-hidden">
            <div className="flex items-center justify-between mb-10">
               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-orange-50 rounded-full flex items-center justify-center text-orange-600">
                     <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h4 className="text-xl font-black text-secondary tracking-tight">Payment Proof Verification</h4>
               </div>
               <span className="px-4 py-1.5 bg-surface border border-border rounded-full text-[9px] font-black text-secondary uppercase tracking-widest">
                  {pendingOrders.length} Review Needed
               </span>
            </div>
            
            <div className="space-y-4">
               {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-4">
                     <Loader2 className="h-10 w-10 animate-spin text-primary" />
                     <p className="text-[10px] font-black text-foreground/20 uppercase tracking-widest">Accessing Ledger...</p>
                  </div>
               ) : pendingOrders.length === 0 ? (
                  <div className="py-24 text-center border-2 border-dashed border-border rounded-[2rem] space-y-4">
                     <CheckCircle2 className="h-12 w-12 text-primary/10 mx-auto" />
                     <p className="text-sm font-black text-foreground/30 uppercase tracking-widest">Ledger Reconciled</p>
                  </div>
               ) : (
                 <div className="space-y-4">
                    {pendingOrders.map((order) => (
                      <div key={order.id} className="group flex items-center justify-between p-6 bg-surface rounded-[2rem] border border-border hover:border-primary/20 transition-all">
                        <div className="flex items-center gap-6">
                            <div className="h-14 w-14 rounded-2xl bg-white shadow-soft flex items-center justify-center text-primary font-black border border-border">
                              {order.buyerName?.charAt(0) || "U"}
                            </div>
                            <div>
                              <div className="flex items-center gap-3">
                                 <p className="text-sm font-black text-secondary uppercase tracking-tight">Order #{order.id.slice(-6).toUpperCase()}</p>
                                 <span className="text-[9px] font-bold text-foreground/20 uppercase">{new Date(order.createdAt?.toDate()).toLocaleDateString()}</span>
                              </div>
                              <p className="text-xs font-medium text-foreground/40 mt-1 italic">{order.buyerName} • <span className="font-black text-primary">${Number(order.finalPrice || order.totalAmount).toFixed(2)}</span></p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button 
                              onClick={() => handleReject(order.id)}
                              className="h-12 w-12 flex items-center justify-center text-foreground/20 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100"
                              title="Reject Proof"
                            >
                              <XCircle className="h-5 w-5" />
                            </button>
                            <button 
                              onClick={() => handleVerify(order.id)}
                              className="h-12 w-12 flex items-center justify-center text-foreground/20 hover:text-green-500 hover:bg-green-50 rounded-xl transition-all border border-transparent hover:border-green-100"
                              title="Verify Payment"
                            >
                              <CheckCircle2 className="h-5 w-5" />
                            </button>
                        </div>
                      </div>
                    ))}
                 </div>
               )}
            </div>
          </div>

          {/* Logistics Summary */}
          <div className="bg-secondary p-10 rounded-[3rem] text-white shadow-deep space-y-8">
            <div className="flex items-center gap-4 opacity-60">
               <TrendingUp className="h-6 w-6" />
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em]">B2B Logistics Pulse</h4>
            </div>
            
            <div className="space-y-6">
               {[
                 { label: "Active Negotiations", value: "14 Inquiries", trend: "High" },
                 { label: "Transit Queue", value: "28 Shipments", trend: "Normal" },
                 { label: "Quality Audit", value: "0 Flags", trend: "Excellent" },
               ].map((item, i) => (
                 <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">{item.label}</p>
                    <div className="flex items-center justify-between">
                       <p className="text-lg font-black">{item.value}</p>
                       <span className="text-[9px] font-black uppercase tracking-widest text-primary">{item.trend}</span>
                    </div>
                 </div>
               ))}
            </div>

            <div className="pt-8 border-t border-white/10">
               <p className="text-[10px] font-medium text-white/40 leading-relaxed italic">
                  All systems operating within global latency thresholds. SSL secure line active for financial reconciliation.
               </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
