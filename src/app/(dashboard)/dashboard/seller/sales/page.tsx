"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { TrendingUp, DollarSign, ShoppingBag, ArrowUpRight, Calendar, Download, Filter } from "lucide-react";

export default function SellerSalesPage() {
  const stats = [
    { label: "Total Revenue", value: "$12,840", icon: DollarSign, trend: "+12.5%", color: "text-primary", bg: "bg-primary/5" },
    { label: "Orders Fulfilled", value: "48", icon: ShoppingBag, trend: "+8.2%", color: "text-accent", bg: "bg-accent/5" },
    { label: "Avg. Order Value", value: "$267", icon: TrendingUp, trend: "-2.4%", color: "text-secondary", bg: "bg-secondary/5" },
  ];

  const recentSales = [
    { id: "ORD-9901", product: "Silk Base Lace Front", customer: "Sarah J.", amount: "$449", date: "2024-05-14", status: "Delivered" },
    { id: "ORD-9902", product: "Ultra-Thin Skin System", customer: "Michael R.", amount: "$299", date: "2024-05-13", status: "In Transit" },
    { id: "ORD-9903", product: "Custom Mono Top", customer: "David K.", amount: "$599", date: "2024-05-12", status: "Processing" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Sales Analytics</h3>
            <p className="text-foreground/50 font-medium">Track your performance and revenue growth.</p>
          </div>
          <div className="flex gap-4">
             <button className="p-4 bg-white border border-border rounded-2xl text-foreground/40 hover:text-primary transition-all shadow-soft">
                <Download className="h-5 w-5" />
             </button>
             <button className="fintech-button bg-primary text-white shadow-soft flex items-center gap-3 px-8 py-4 text-sm font-black uppercase tracking-widest">
                <Calendar className="h-5 w-5" /> Last 30 Days
             </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {stats.map((stat, i) => (
             <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-border shadow-deep hover:shadow-soft transition-all group">
                <div className="flex items-center justify-between mb-6">
                   <div className={`h-14 w-14 ${stat.bg} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                      <stat.icon className={`h-7 w-7 ${stat.color}`} />
                   </div>
                   <div className="flex items-center gap-1 text-[10px] font-black text-accent bg-accent/5 px-2 py-1 rounded-lg uppercase tracking-widest">
                      {stat.trend} <ArrowUpRight className="h-3 w-3" />
                   </div>
                </div>
                <p className="text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                <h4 className="text-3xl font-black text-secondary tracking-tighter">{stat.value}</h4>
             </div>
           ))}
        </div>

        {/* Sales Table */}
        <div className="bg-white rounded-[2.5rem] border border-border shadow-deep overflow-hidden">
          <div className="p-8 border-b border-border bg-surface/30 flex items-center justify-between">
            <h4 className="text-sm font-black text-secondary uppercase tracking-[0.2em]">Transaction History</h4>
            <button className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
               <Filter className="h-4 w-4" /> Advanced Filter
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">
                <tr>
                  <th className="px-8 py-6">Order ID</th>
                  <th className="px-8 py-6">Product</th>
                  <th className="px-8 py-6">Customer</th>
                  <th className="px-8 py-6">Amount</th>
                  <th className="px-8 py-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-surface/50 transition-colors">
                    <td className="px-8 py-6 text-xs font-black text-primary">{sale.id}</td>
                    <td className="px-8 py-6">
                       <p className="text-sm font-bold text-secondary">{sale.product}</p>
                       <p className="text-[10px] font-medium text-foreground/40 uppercase tracking-widest mt-0.5">{sale.date}</p>
                    </td>
                    <td className="px-8 py-6">
                       <span className="text-xs font-bold text-secondary">{sale.customer}</span>
                    </td>
                    <td className="px-8 py-6">
                       <span className="text-sm font-black text-secondary">{sale.amount}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                         sale.status === 'Delivered' ? 'bg-accent/5 text-accent border-accent/10' : 
                         sale.status === 'Processing' ? 'bg-orange-50 text-orange-500 border-orange-100' : 
                         'bg-primary/5 text-primary border-primary/10'
                       }`}>
                         {sale.status}
                       </span>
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
