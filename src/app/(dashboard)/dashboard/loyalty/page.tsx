"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Star, Award, Zap, TrendingUp, Gift, ChevronRight, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function BuyerLoyaltyPage() {
  const achievements = [
    { name: "Verified Buyer", date: "May 2024", icon: Award, color: "text-primary", bg: "bg-primary/5" },
    { name: "Frequent Flyer", date: "Pending", icon: Zap, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "High Spender", date: "Pending", icon: Star, color: "text-accent", bg: "bg-accent/5" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Loyalty & Rewards</h3>
            <p className="text-foreground/50 font-medium">Your activity directly impacts your marketplace status and benefits.</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl border border-border shadow-soft flex items-center gap-3">
             <Star className="h-5 w-5 text-primary fill-primary" />
             <span className="text-lg font-black text-secondary">2,450 Points</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Score Card */}
           <div className="lg:col-span-2 p-10 bg-secondary rounded-[3rem] text-white relative overflow-hidden shadow-deep">
              <div className="relative z-10 space-y-10">
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-xs font-black uppercase tracking-[0.2em] text-white/40">Marketplace Standing</p>
                       <h4 className="text-4xl font-black tracking-tighter mt-2">Elite Partner Level</h4>
                    </div>
                    <div className="h-20 w-20 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md border border-white/10">
                       <Award className="h-10 w-10 text-white" />
                    </div>
                 </div>

                 <div className="grid grid-cols-3 gap-8">
                    <div className="space-y-1">
                       <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Buy Score</p>
                       <p className="text-2xl font-black">98/100</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Total Orders</p>
                       <p className="text-2xl font-black">12</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Discount Tier</p>
                       <p className="text-2xl font-black">15% Off</p>
                    </div>
                 </div>

                 <div className="pt-4">
                    <button className="bg-white text-secondary px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-surface transition-all shadow-soft">
                       Redeem Points
                    </button>
                 </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                 <Star className="h-64 w-64 rotate-12" />
              </div>
           </div>

           {/* Achievements */}
           <div className="bg-white p-10 rounded-[2.5rem] border border-border shadow-deep flex flex-col gap-8">
              <h4 className="text-xs font-black text-secondary uppercase tracking-[0.2em]">Key Badges</h4>
              <div className="space-y-6">
                 {achievements.map((item, i) => (
                   <div key={i} className="flex items-center gap-4 group">
                      <div className={`h-12 w-12 ${item.bg} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                         <item.icon className={`h-6 w-6 ${item.color}`} />
                      </div>
                      <div className="flex-1">
                         <p className="text-sm font-black text-secondary">{item.name}</p>
                         <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">{item.date}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-foreground/20" />
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* How it works */}
        <div className="bg-surface/50 p-10 rounded-[2.5rem] border border-border border-dashed">
           <h4 className="text-sm font-black text-secondary uppercase tracking-[0.2em] mb-8">How to earn points</h4>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Successful Purchase", desc: "Earn 1 point for every $10 spent.", icon: ShoppingBag },
                { title: "Leave a Review", desc: "Get 50 points for every photo review.", icon: Star },
                { title: "Refer a Pro", desc: "Earn 500 points when they register.", icon: Gift },
              ].map((step, i) => (
                <div key={i} className="space-y-4">
                   <div className="h-10 w-10 bg-white rounded-xl shadow-soft flex items-center justify-center text-primary">
                      <step.icon className="h-5 w-5" />
                   </div>
                   <h5 className="font-black text-secondary text-sm uppercase tracking-widest">{step.title}</h5>
                   <p className="text-xs font-medium text-foreground/50 leading-relaxed">{step.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
