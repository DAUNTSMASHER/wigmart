"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Truck, Search, MapPin, Package, Clock, ExternalLink, ShieldCheck } from "lucide-react";

export default function AgentTrackingPage() {
  const shipments = [
    { id: "SHIP-1001", order: "ORD-9901", destination: "New York, USA", carrier: "DHL Express", status: "In Transit", lastUpdate: "2 hours ago" },
    { id: "SHIP-1002", order: "ORD-9902", destination: "London, UK", carrier: "FedEx", status: "Customs Hold", lastUpdate: "5 hours ago" },
    { id: "SHIP-1003", order: "ORD-9903", destination: "Dhaka, BD", carrier: "Local Logistics", status: "Pickup Scheduled", lastUpdate: "Pending" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Logistics Tracking</h3>
            <p className="text-foreground/50 font-medium">Monitor and update tracking information for active shipments.</p>
          </div>
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/40" />
            <input
              type="text"
              placeholder="Track Order ID..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-border rounded-2xl focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-sm"
            />
          </div>
        </div>

        {/* Tracking Feed */}
        <div className="grid grid-cols-1 gap-6">
           {shipments.map((ship, i) => (
             <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-border shadow-deep hover:shadow-soft transition-all group flex flex-col md:flex-row items-center gap-8">
                <div className="h-20 w-20 bg-primary/5 rounded-3xl flex items-center justify-center shrink-0">
                   <Truck className="h-10 w-10 text-primary" />
                </div>
                
                <div className="flex-1 space-y-4 text-center md:text-left">
                   <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 justify-center md:justify-start">
                      <h4 className="text-lg font-black text-secondary tracking-tight">{ship.id}</h4>
                      <span className="px-3 py-1 bg-surface rounded-full text-[10px] font-black text-foreground/40 uppercase tracking-widest border border-border">
                         Order: {ship.order}
                      </span>
                   </div>
                   
                   <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
                      <div className="flex items-center gap-2">
                         <MapPin className="h-4 w-4 text-primary" />
                         <span className="text-xs font-bold text-secondary">{ship.destination}</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <Package className="h-4 w-4 text-primary" />
                         <span className="text-xs font-bold text-secondary">{ship.carrier}</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <Clock className="h-4 w-4 text-primary" />
                         <span className="text-xs font-bold text-foreground/40 uppercase tracking-widest">{ship.lastUpdate}</span>
                      </div>
                   </div>
                </div>

                <div className="flex flex-col items-center md:items-end gap-4 min-w-[200px]">
                   <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                     ship.status === 'In Transit' ? 'bg-accent/5 text-accent border-accent/10' : 
                     ship.status === 'Customs Hold' ? 'bg-red-50 text-red-500 border-red-100' : 
                     'bg-orange-50 text-orange-500 border-orange-100'
                   }`}>
                     {ship.status}
                   </span>
                   <button className="text-xs font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
                      Update Location <ExternalLink className="h-3 w-3" />
                   </button>
                </div>
             </div>
           ))}
        </div>

        {/* Global Network Card */}
        <div className="p-10 bg-secondary rounded-[3rem] text-white relative overflow-hidden shadow-deep">
           <div className="relative z-10 space-y-4 max-w-lg">
              <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                 <ShieldCheck className="h-7 w-7 text-white" />
              </div>
              <h4 className="text-3xl font-black tracking-tight">Trusted Global Delivery</h4>
              <p className="text-white/60 font-medium leading-relaxed">
                 All shipments are protected by Toupee Mart Logistics Insurance. As an Agent, you are responsible for maintaining real-time accuracy for our buyers.
              </p>
              <button className="bg-white text-secondary px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-surface transition-colors shadow-soft">
                 View Logistics Guidelines
              </button>
           </div>
           
           <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-10 pointer-events-none">
              <Truck className="h-[400px] w-[400px]" />
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
