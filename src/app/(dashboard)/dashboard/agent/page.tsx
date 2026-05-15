"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { Loader2, Package, Truck, MessageSquare, DollarSign, Clock, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useAuthStore } from "@/store/useAuthStore";

export default function AgentDashboardPage() {
  const { user: agent } = useAuthStore();
  const [inquiryOrders, setInquiryOrders] = useState<any[]>([]);
  const [shipmentOrders, setShipmentOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"negotiations" | "shipments">("negotiations");

  useEffect(() => {
    if (!agent) return;

    // Real-time listener for in-progress inquiries assigned to THIS agent
    const qInquiry = query(
      collection(db, "orders"),
      where("agentId", "==", agent.id),
      where("status", "in", ["inquiry_pending", "awaiting_buyer_approval"])
    );

    const unsubscribeInquiry = onSnapshot(qInquiry, (snap) => {
      setInquiryOrders(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    // Real-time listener for orders ready to ship assigned to THIS agent
    const qShipment = query(
      collection(db, "orders"),
      where("agentId", "==", agent.id),
      where("status", "==", "shipped_ready")
    );

    const unsubscribeShipment = onSnapshot(qShipment, (snap) => {
      setShipmentOrders(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setIsLoading(false);
    });

    return () => {
      unsubscribeInquiry();
      unsubscribeShipment();
    };
  }, [agent]);

  return (
    <DashboardLayout>
      <div className="space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Global Logistics Hub</h3>
            <p className="text-foreground/50 font-medium">Manage B2B negotiations and international fulfillment.</p>
          </div>
          
          <div className="flex p-1.5 bg-surface border border-border rounded-2xl">
             <button 
               onClick={() => setActiveTab("negotiations")}
               className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "negotiations" ? 'bg-white text-primary shadow-soft' : 'text-foreground/30 hover:text-secondary'}`}
             >
               Negotiations ({inquiryOrders.length})
             </button>
             <button 
               onClick={() => setActiveTab("shipments")}
               className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "shipments" ? 'bg-white text-primary shadow-soft' : 'text-foreground/30 hover:text-secondary'}`}
             >
               Shipments ({shipmentOrders.length})
             </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "negotiations" ? (
            <motion.div 
              key="negotiations"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
               {isLoading ? (
                 <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[3rem] border border-border">
                    <Loader2 className="h-10 w-10 text-primary animate-spin" />
                    <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em] mt-6">Syncing RFQ Stream...</p>
                 </div>
               ) : inquiryOrders.length === 0 ? (
                 <div className="bg-white rounded-[3rem] border border-border p-24 text-center space-y-4">
                    <Clock className="h-12 w-12 text-foreground/10 mx-auto" />
                    <h4 className="text-lg font-black text-secondary uppercase tracking-tight">Inquiry Queue Clear</h4>
                    <p className="text-sm font-medium text-foreground/30 max-w-xs mx-auto">All buyer inquiries have been processed. New RFQs will appear here in real-time.</p>
                 </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {inquiryOrders.map((order) => (
                      <Link 
                        key={order.id} 
                        href={`/dashboard/agent/order/${order.id}`}
                        className="group bg-white p-8 rounded-[2.5rem] border border-border shadow-soft hover:border-primary/30 hover:shadow-medium transition-all"
                      >
                         <div className="flex items-center justify-between mb-6">
                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${order.status === 'inquiry_pending' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                               {order.status.replace(/_/g, ' ')}
                            </span>
                            <span className="text-[10px] font-bold text-foreground/20">#{order.id.slice(-6).toUpperCase()}</span>
                         </div>
                         <h4 className="text-lg font-black text-secondary tracking-tight mb-2">{order.buyerName}</h4>
                         <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-2xl font-black text-primary">${(order.requestedPrice || order.totalAmount).toFixed(2)}</span>
                            <span className="text-[10px] font-bold text-foreground/20 uppercase">Requested</span>
                         </div>
                         <div className="pt-6 border-t border-border flex items-center justify-between">
                            <div className="flex items-center gap-2">
                               <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                               <span className="text-[9px] font-black text-secondary uppercase tracking-widest">Active RFQ</span>
                            </div>
                            <ArrowRight className="h-4 w-4 text-foreground/20 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                         </div>
                      </Link>
                    ))}
                 </div>
               )}
            </motion.div>
          ) : (
            <motion.div 
              key="shipments"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
               {shipmentOrders.length === 0 ? (
                 <div className="bg-white rounded-[3rem] border border-border p-24 text-center space-y-4">
                    <Truck className="h-12 w-12 text-foreground/10 mx-auto" />
                    <h4 className="text-lg font-black text-secondary uppercase tracking-tight">Logistics Ready</h4>
                    <p className="text-sm font-medium text-foreground/30 max-w-xs mx-auto">No orders currently awaiting shipment dispatch.</p>
                 </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {shipmentOrders.map((order) => (
                      <Link 
                        key={order.id} 
                        href={`/dashboard/agent/order/${order.id}`}
                        className="group bg-white p-8 rounded-[2.5rem] border border-border shadow-soft hover:border-primary/30 hover:shadow-medium transition-all"
                      >
                         <div className="flex items-center justify-between mb-6">
                            <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[9px] font-black uppercase tracking-widest">
                               Payment Verified
                            </span>
                            <span className="text-[10px] font-bold text-foreground/20">#{order.id.slice(-6).toUpperCase()}</span>
                         </div>
                         <h4 className="text-lg font-black text-secondary tracking-tight mb-2">{order.buyerName}</h4>
                         <div className="flex items-center gap-2 mb-6">
                            <Package className="h-4 w-4 text-primary" />
                            <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">{order.items?.length || 0} Systems Ready</span>
                         </div>
                         <div className="pt-6 border-t border-border flex items-center justify-between">
                            <div className="flex items-center gap-2 text-secondary">
                               <Truck className="h-4 w-4" />
                               <span className="text-[9px] font-black uppercase tracking-widest">Dispatch Queue</span>
                            </div>
                            <div className="fintech-button bg-primary text-white px-4 py-2 text-[9px] font-black uppercase tracking-widest">Fulfill</div>
                         </div>
                      </Link>
                    ))}
                 </div>
               )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
