"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Plus, 
  Package, 
  BarChart3, 
  CreditCard,
  ArrowUpRight,
  ShoppingBag,
  MessageSquare,
  TrendingUp,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { startConversation } from "@/lib/firebaseUtils";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function SellerDashboard() {
  const { user } = useAuthStore();
  const router = useRouter();

  const handleMessageAdmin = async () => {
    if (!user) return;
    try {
      const convId = await startConversation(
        [user.id, "admin_user_id"], 
        [user.name, "Platform Administrator"]
      );
      router.push(`/dashboard/messages?active=${convId}`);
    } catch (error: any) {
      toast.error("Failed to connect to administration");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Supply Command</h3>
            <p className="text-foreground/50 font-medium italic mt-1">Manage your B2B manufacturing output and global sales.</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleMessageAdmin}
              className="fintech-button bg-surface text-secondary border border-border shadow-deep flex items-center gap-3 px-8 py-4 text-xs font-black uppercase tracking-widest hover:bg-white"
            >
              <MessageSquare className="h-4 w-4" /> Message Admin
            </button>
            <Link 
              href="/dashboard/seller/inventory/new" 
              className="fintech-button bg-primary text-white shadow-deep flex items-center gap-3 px-8 py-4 text-xs font-black uppercase tracking-widest hover:bg-primary-dark"
            >
              <Plus className="h-4 w-4" /> Add Inventory
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: "Active Inventory", value: "12 Systems", icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Quarterly Volume", value: "84 Units", icon: TrendingUp, color: "text-primary", bg: "bg-primary/5" },
            { label: "Settled Balance", value: "$4,290.00", icon: CreditCard, color: "text-green-600", bg: "bg-green-50" },
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] border border-border shadow-soft group hover:border-primary/20 transition-all"
            >
               <div className="flex items-center gap-6">
                  <div className={cn("p-4 rounded-2xl shadow-medium transition-transform group-hover:scale-110", stat.bg, stat.color)}>
                     <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">{stat.label}</p>
                     <p className="text-3xl font-black text-secondary tracking-tighter mt-1">{stat.value}</p>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Recent Sales Table Preview */}
          <div className="lg:col-span-2 bg-white rounded-[3rem] border border-border shadow-deep overflow-hidden">
             <div className="p-10 border-b border-border flex items-center justify-between bg-surface/30">
                <div className="flex items-center gap-4">
                   <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-primary shadow-soft border border-border">
                      <ShoppingBag className="h-5 w-5" />
                   </div>
                   <h4 className="text-lg font-black text-secondary tracking-tight">Procurement History</h4>
                </div>
                <Link href="/dashboard/seller/inventory" className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Manage All</Link>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-surface text-[9px] font-black text-foreground/30 uppercase tracking-[0.3em]">
                      <tr>
                         <th className="px-10 py-6">Hair System</th>
                         <th className="px-10 py-6 text-center">Status</th>
                         <th className="px-10 py-6 text-right">Settlement</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-border">
                      {[1, 2, 3].map((i) => (
                        <tr key={i} className="hover:bg-surface/50 transition-all group">
                           <td className="px-10 py-8">
                              <p className="text-sm font-black text-secondary uppercase tracking-tight">Silk Master V2</p>
                              <p className="text-[9px] font-bold text-foreground/40 uppercase tracking-widest mt-1">18&quot; • Natural Black • 130% Density</p>
                           </td>
                           <td className="px-10 py-8">
                              <div className="flex justify-center">
                                 <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-green-50 text-green-600 border border-green-100">
                                    <div className="h-1.5 w-1.5 rounded-full bg-green-600 animate-pulse" /> Dispatched
                                 </span>
                              </div>
                           </td>
                           <td className="px-10 py-8 text-right">
                              <p className="text-lg font-black text-secondary tracking-tighter">$349.00</p>
                              <p className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest">May 12, 2024</p>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>

          {/* Product Performance Card */}
          <div className="space-y-8">
             <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-10">
                <h4 className="text-sm font-black text-secondary uppercase tracking-widest">Top Performers</h4>
                <div className="space-y-8">
                   {[
                     { name: "Silk Master V2", sales: "32 Units", growth: "+12%" },
                     { name: "HD Ultra Thin", sales: "24 Units", growth: "+8%" },
                     { name: "Lace Front XL", sales: "18 Units", growth: "+5%" },
                   ].map((item, i) => (
                     <div key={i} className="flex items-center justify-between group">
                        <div className="flex items-center gap-5">
                           <div className="h-12 w-12 rounded-2xl bg-surface flex items-center justify-center font-black text-primary border border-border group-hover:bg-primary group-hover:text-white transition-all">
                              {i + 1}
                           </div>
                           <div>
                              <p className="text-sm font-black text-secondary uppercase tracking-tight">{item.name}</p>
                              <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">{item.sales}</p>
                           </div>
                        </div>
                        <span className="text-xs font-black text-green-600">{item.growth}</span>
                     </div>
                   ))}
                </div>
                
                <div className="mt-10 pt-10 border-t border-border">
                   <div className="bg-secondary p-8 rounded-[2rem] text-white shadow-deep flex items-center justify-between group cursor-pointer hover:bg-secondary-dark transition-all">
                      <div>
                         <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">Upcoming Payout</p>
                         <p className="text-xl font-black tracking-tight">May 25, 2024</p>
                      </div>
                      <ArrowRight className="h-6 w-6 text-accent group-hover:translate-x-2 transition-transform" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
