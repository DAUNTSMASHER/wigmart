"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  Filter,
  CheckCircle2,
  XCircle,
  Eye,
  FileText,
  Loader2
} from "lucide-react";
import { useState, useEffect } from "react";
import { getPendingOrders, verifyOrderPayment } from "@/lib/firebaseUtils";

export default function AdminFinancialsPage() {
  const [tab, setTab] = useState("verifications");
  const [pendingOrders, setPendingOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [tab]);

  async function loadData() {
    setIsLoading(true);
    try {
      if (tab === "verifications") {
        const orders = await getPendingOrders();
        setPendingOrders(orders);
      }
    } catch (error) {
      console.error("Failed to load financials:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleVerify = async (orderId: string) => {
    try {
      await verifyOrderPayment(orderId);
      loadData(); // Reload list
    } catch (error) {
      console.error("Verification failed:", error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-secondary">Financial Control</h3>
            <p className="text-foreground/50">Manage platform transactions, payments, and payouts.</p>
          </div>
          <div className="flex bg-white p-1.5 rounded-2xl border border-border shadow-soft w-fit">
             <button 
               onClick={() => setTab("verifications")}
               className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${tab === 'verifications' ? 'bg-primary text-white shadow-soft' : 'text-foreground/40 hover:text-secondary'}`}
             >
                Verifications
             </button>
             <button 
               onClick={() => setTab("payouts")}
               className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${tab === 'payouts' ? 'bg-primary text-white shadow-soft' : 'text-foreground/40 hover:text-secondary'}`}
             >
                Seller Payouts
             </button>
             <button 
               onClick={() => setTab("incentives")}
               className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${tab === 'incentives' ? 'bg-primary text-white shadow-soft' : 'text-foreground/40 hover:text-secondary'}`}
             >
                Agent Incentives
             </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white p-6 rounded-3xl border border-border shadow-soft flex items-center justify-between">
              <div>
                 <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Platform Escrow</p>
                 <p className="text-2xl font-bold text-secondary">$52,490.00</p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                 <CreditCard className="h-6 w-6" />
              </div>
           </div>
           <div className="bg-white p-6 rounded-3xl border border-border shadow-soft flex items-center justify-between">
              <div>
                 <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Pending Payouts</p>
                 <p className="text-2xl font-bold text-secondary">$8,240.00</p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                 <ArrowUpRight className="h-6 w-6" />
              </div>
           </div>
           <div className="bg-white p-6 rounded-3xl border border-border shadow-soft flex items-center justify-between">
              <div>
                 <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Total Commission</p>
                 <p className="text-2xl font-bold text-primary">$12,400.00</p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                 <ArrowDownLeft className="h-6 w-6" />
              </div>
           </div>
        </div>

        {/* Dynamic List */}
        <div className="bg-white rounded-3xl border border-border shadow-soft overflow-hidden">
           <div className="p-6 border-b border-border flex items-center justify-between bg-surface/30">
              <div className="relative max-w-sm w-full">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                 <input type="text" placeholder="Search transactions..." className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/10" />
              </div>
              <button className="p-2 border border-border rounded-xl text-foreground/40 hover:text-secondary transition-colors">
                 <Filter className="h-4 w-4" />
              </button>
           </div>

           <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface border-b border-border">
                    <th className="px-6 py-4 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Order ID</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Buyer</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Amount</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Method</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-foreground/40 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {isLoading ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center">
                        <Loader2 className="h-8 w-8 text-primary animate-spin mx-auto" />
                        <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest mt-2">Loading Verifications...</p>
                      </td>
                    </tr>
                  ) : pendingOrders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-sm text-foreground/40 font-medium">
                        No pending verifications found.
                      </td>
                    </tr>
                  ) : (
                    pendingOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-surface/50 transition-colors">
                        <td className="px-6 py-5 font-mono text-xs font-bold text-secondary">
                          #{order.id.slice(-6).toUpperCase()}
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-sm font-semibold text-secondary">{order.buyerName}</span>
                        </td>
                        <td className="px-6 py-5 text-sm font-bold text-secondary">
                          ${order.totalAmount.toFixed(2)}
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-primary" />
                            <span className="text-xs font-medium text-foreground/70 uppercase">{order.paymentMethod}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button 
                              onClick={() => handleVerify(order.id)}
                              className="h-8 px-4 rounded-lg bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider hover:bg-green-600 transition-colors"
                            >
                              Verify
                            </button>
                            <button className="p-2 rounded-lg border border-border text-foreground/40 hover:text-red-500 transition-colors">
                              <XCircle className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
