"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { CreditCard, ArrowDownRight, Wallet, Clock, CheckCircle2, AlertCircle, ChevronRight } from "lucide-react";

export default function SellerPayoutsPage() {
  const payouts = [
    { id: "PAY-501", amount: "$1,240.00", date: "2024-05-10", status: "Completed", method: "Bank Transfer" },
    { id: "PAY-502", amount: "$890.50", date: "2024-05-01", status: "Completed", method: "PayPal" },
    { id: "PAY-503", amount: "$2,100.00", date: "2024-04-15", status: "Processing", method: "Bank Transfer" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Payout Management</h3>
            <p className="text-foreground/50 font-medium">Manage your earnings and withdrawal methods.</p>
          </div>
          <button className="fintech-button bg-primary text-white shadow-soft flex items-center gap-3 px-8 py-4 text-sm font-black uppercase tracking-widest">
            <Wallet className="h-5 w-5" /> Request Payout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Current Balance */}
           <div className="p-10 bg-secondary rounded-[2.5rem] text-white relative overflow-hidden shadow-deep">
              <div className="relative z-10 space-y-6">
                 <div className="flex items-center justify-between">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-white/40">Available Balance</p>
                    <CreditCard className="h-6 w-6 text-white/20" />
                 </div>
                 <h4 className="text-5xl font-black tracking-tighter">$4,320.80</h4>
                 <div className="flex items-center gap-4 pt-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-white/10 px-3 py-1.5 rounded-full">
                       <CheckCircle2 className="h-3 w-3 text-accent" /> Verified
                    </div>
                    <p className="text-[10px] font-medium text-white/40 italic">Next scheduled payout: May 20, 2024</p>
                 </div>
              </div>
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                 <Wallet className="h-40 w-40" />
              </div>
           </div>

           {/* Stats */}
           <div className="bg-white p-10 rounded-[2.5rem] border border-border shadow-deep flex flex-col justify-between">
              <div className="space-y-6">
                 <h4 className="text-xs font-black text-secondary uppercase tracking-[0.2em]">Payout Analytics</h4>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <span className="text-sm font-medium text-foreground/40">Total Withdrawn</span>
                       <span className="text-sm font-black text-secondary">$18,240</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-sm font-medium text-foreground/40">Pending Approval</span>
                       <span className="text-sm font-black text-primary">$2,100</span>
                    </div>
                 </div>
              </div>
              <button className="mt-8 text-xs font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
                 View Tax Documents <ChevronRight className="h-4 w-4" />
              </button>
           </div>
        </div>

        {/* History Table */}
        <div className="bg-white rounded-[2.5rem] border border-border shadow-deep overflow-hidden">
          <div className="p-8 border-b border-border bg-surface/30">
            <h4 className="text-sm font-black text-secondary uppercase tracking-[0.2em]">Withdrawal History</h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">
                <tr>
                  <th className="px-8 py-6">Transaction ID</th>
                  <th className="px-8 py-6">Method</th>
                  <th className="px-8 py-6">Date</th>
                  <th className="px-8 py-6">Amount</th>
                  <th className="px-8 py-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {payouts.map((pay) => (
                  <tr key={pay.id} className="hover:bg-surface/50 transition-colors">
                    <td className="px-8 py-6 text-xs font-black text-primary">{pay.id}</td>
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4 text-foreground/30" />
                          <span className="text-sm font-bold text-secondary">{pay.method}</span>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <span className="text-xs font-medium text-foreground/40 uppercase tracking-widest">{pay.date}</span>
                    </td>
                    <td className="px-8 py-6">
                       <span className="text-sm font-black text-secondary">{pay.amount}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <div className="flex items-center justify-end gap-2">
                          {pay.status === 'Completed' ? (
                            <div className="flex items-center gap-1.5 text-[10px] font-black text-accent uppercase tracking-widest">
                               <CheckCircle2 className="h-3.5 w-3.5" /> {pay.status}
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 text-[10px] font-black text-orange-500 uppercase tracking-widest">
                               <Clock className="h-3.5 w-3.5" /> {pay.status}
                            </div>
                          )}
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
