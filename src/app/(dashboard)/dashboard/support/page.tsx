"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { LifeBuoy, AlertCircle, MessageSquare, ShieldCheck, ChevronRight, FileText, Search, Clock, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { startConversation } from "@/lib/firebaseUtils";
import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function BuyerSupportPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [isStarting, setIsStarting] = useState(false);

  const tickets = [
    { id: "TKT-201", subject: "Shipping delay on order #ORD-9901", status: "In Progress", date: "2 hours ago" },
    { id: "TKT-198", subject: "Product color verification help", status: "Resolved", date: "May 12, 2024" },
  ];

  const handleStartConversation = async () => {
    if (!user) return;
    setIsStarting(true);
    try {
      const convId = await startConversation(
        [user.id, "system_agent"],
        [user.name, "Global Concierge"]
      );
      router.push(`/dashboard/messages?active=${convId}`);
    } catch (error: any) {
      toast.error("Failed to connect to concierge");
    } finally {
      setIsStarting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Support & Assistance</h3>
            <p className="text-foreground/50 font-medium italic mt-1">Direct secure line to our global fulfillment experts.</p>
          </div>
          <button 
            onClick={handleStartConversation}
            disabled={isStarting}
            className="fintech-button bg-primary text-white shadow-deep flex items-center gap-3 px-8 py-4 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02]"
          >
            {isStarting ? <Loader2 className="h-5 w-5 animate-spin" /> : <MessageSquare className="h-5 w-5" />}
            {isStarting ? "Connecting..." : "Open Concierge Line"}
          </button>
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "Order Tracking", icon: Search, color: "text-primary", bg: "bg-primary/5" },
             { title: "Policy Archive", icon: FileText, color: "text-accent", bg: "bg-accent/5" },
             { title: "Escrow Rules", icon: ShieldCheck, color: "text-secondary", bg: "bg-secondary/5" },
           ].map((item, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="bg-white p-8 rounded-[2.5rem] border border-border shadow-soft hover:border-primary/20 hover:shadow-medium transition-all flex flex-col items-center text-center gap-6 group"
             >
                <div className={`h-16 w-16 ${item.bg} rounded-3xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-inner`}>
                   <item.icon className={`h-8 w-8 ${item.color}`} />
                </div>
                <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.2em]">{item.title}</h4>
                <button className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
                   View Documentation <ChevronRight className="h-3 w-3" />
                </button>
             </motion.div>
           ))}
        </div>

        {/* Support Tickets */}
        <div className="bg-white rounded-[3rem] border border-border shadow-deep overflow-hidden">
           <div className="p-10 border-b border-border bg-surface/30 flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-primary shadow-soft border border-border">
                    <LifeBuoy className="h-5 w-5" />
                 </div>
                 <h4 className="text-sm font-black text-secondary uppercase tracking-[0.2em]">Active Audit Tickets</h4>
              </div>
              <span className="px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-[9px] font-black uppercase tracking-widest">
                 {tickets.length} Pending Actions
              </span>
           </div>

           <div className="divide-y divide-border">
              {tickets.map((tkt) => (
                <div key={tkt.id} className="p-8 flex items-center justify-between hover:bg-surface transition-all group">
                   <div className="flex items-center gap-6">
                      <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center border border-border shadow-soft group-hover:bg-primary group-hover:text-white transition-all">
                         <AlertCircle className="h-6 w-6" />
                      </div>
                      <div>
                         <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-1">{tkt.id}</p>
                         <h5 className="text-sm font-black text-secondary tracking-tight">{tkt.subject}</h5>
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-8">
                      <div className="text-right hidden sm:block">
                         <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-widest">Update</p>
                         <p className="text-xs font-bold text-secondary">{tkt.date}</p>
                      </div>
                      <div className="flex items-center gap-4">
                         <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                           tkt.status === 'Resolved' ? 'bg-accent/5 text-accent border-accent/10' : 'bg-orange-50 text-orange-500 border-orange-100 animate-pulse'
                         }`}>
                           {tkt.status}
                         </span>
                         <ChevronRight className="h-4 w-4 text-foreground/20 group-hover:text-primary transition-all" />
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Emergency Help */}
        <div className="p-12 bg-secondary rounded-[3.5rem] text-white relative overflow-hidden shadow-deep">
           <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="max-w-md text-center lg:text-left">
                 <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center mb-6 mx-auto lg:mx-0">
                    <ShieldCheck className="h-6 w-6 text-accent" />
                 </div>
                 <h4 className="text-4xl font-black tracking-tight mb-4">24/7 Agent Availability</h4>
                 <p className="text-white/50 font-medium text-sm leading-relaxed mb-8">
                    Registered hair professionals have direct priority access to our global fulfillment network for urgent shipping or quality concerns.
                 </p>
                 <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                    <div className="flex -space-x-3">
                       {[1, 2, 3, 4].map(i => (
                         <div key={i} className="h-10 w-10 rounded-full border-2 border-secondary bg-surface shadow-medium" />
                       ))}
                    </div>
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">
                       <span className="text-accent">12 Global Agents</span> live now
                    </p>
                 </div>
              </div>
              <button 
                onClick={handleStartConversation}
                className="bg-white text-secondary px-12 py-6 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-[10px] hover:bg-surface transition-all shadow-deep w-full lg:w-auto active:scale-95"
              >
                 Request Immediate Callback
              </button>
           </div>
           
           <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-10 pointer-events-none">
              <LifeBuoy className="h-[500px] w-[500px] animate-[spin_60s_linear_infinite]" />
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
