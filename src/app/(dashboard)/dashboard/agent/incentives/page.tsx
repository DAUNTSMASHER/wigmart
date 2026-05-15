"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Gift, TrendingUp, Award, DollarSign, Target, ArrowRight, Zap } from "lucide-react";

export default function AgentIncentivesPage() {
  const stats = [
    { label: "Earnings This Month", value: "$1,840", icon: DollarSign, color: "text-primary" },
    { label: "Total Commissions", value: "$12,450", icon: TrendingUp, color: "text-accent" },
    { label: "Verification Bonus", value: "$450", icon: Zap, color: "text-orange-500" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Agent Incentives</h3>
            <p className="text-foreground/50 font-medium">Track your commission growth and performance rewards.</p>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center shadow-medium">
             <Award className="h-6 w-6 text-white" />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {stats.map((stat, i) => (
             <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-border shadow-deep hover:shadow-soft transition-all">
                <div className="flex items-center gap-4 mb-4">
                   <div className="h-12 w-12 bg-surface rounded-2xl flex items-center justify-center">
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                   </div>
                   <p className="text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">{stat.label}</p>
                </div>
                <h4 className="text-3xl font-black text-secondary tracking-tighter">{stat.value}</h4>
             </div>
           ))}
        </div>

        {/* Level & Milestone */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 bg-secondary rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-deep">
              <div className="relative z-10 space-y-8">
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-xs font-black uppercase tracking-[0.2em] text-white/40">Current Achievement</p>
                       <h4 className="text-3xl font-black tracking-tight mt-1">Silver Field Agent</h4>
                    </div>
                    <div className="h-16 w-16 bg-white/10 rounded-3xl flex items-center justify-center">
                       <Award className="h-8 w-8 text-white" />
                    </div>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest">
                       <span>Progress to Gold Level</span>
                       <span className="text-white/40">75% Complete</span>
                    </div>
                    <div className="h-4 bg-white/10 rounded-full overflow-hidden border border-white/5 p-1">
                       <div className="h-full bg-accent rounded-full shadow-[0_0_15px_rgba(30,190,165,0.5)]" style={{ width: '75%' }} />
                    </div>
                    <p className="text-xs font-medium text-white/50 italic">Fulfill 12 more orders to unlock 5% commission bonus.</p>
                 </div>

                 <button className="bg-white text-secondary px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-surface transition-all flex items-center gap-3">
                    View My Achievements <ArrowRight className="h-4 w-4" />
                 </button>
              </div>
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                 <Target className="h-64 w-64" />
              </div>
           </div>

           <div className="bg-white p-10 rounded-[2.5rem] border border-border shadow-deep flex flex-col justify-between">
              <div className="space-y-6">
                 <div className="h-14 w-14 bg-accent/5 rounded-2xl flex items-center justify-center">
                    <Gift className="h-8 w-8 text-accent" />
                 </div>
                 <h4 className="text-xl font-black text-secondary tracking-tight">Active Campaign</h4>
                 <p className="text-sm font-medium text-foreground/40 leading-relaxed">
                   Get a extra $50 bonus for every "Skin System" product verified this week.
                 </p>
              </div>
              <button className="fintech-button bg-accent text-white w-full py-4 text-xs font-black uppercase tracking-widest shadow-medium">
                 Opt In Now
              </button>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
