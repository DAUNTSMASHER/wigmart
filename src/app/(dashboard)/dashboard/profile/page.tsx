"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useAuthStore } from "@/store/useAuthStore";
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Camera, 
  Settings, 
  CreditCard, 
  Bell, 
  Lock,
  Loader2,
  Package,
  Truck,
  CheckCircle2,
  Building
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { db } from "@/lib/firebase";
import { doc, updateDoc } from "firebase/firestore";

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [isUpdating, setIsUpdating] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    businessName: (user as any)?.businessName || "",
  });

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsUpdating(true);
    try {
      const userRef = doc(db, "users", user.id);
      await updateDoc(userRef, {
        name: formData.name,
        phone: formData.phone,
        businessName: formData.businessName,
      });
      toast.success("Professional identity updated");
    } catch (error: any) {
      toast.error("Update failed: " + error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-10 pb-12">
        <div className="flex items-center justify-between">
           <div>
              <h3 className="text-3xl font-black text-secondary tracking-tight">Identity Node</h3>
              <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] mt-1">Global Marketplace Credentials</p>
           </div>
           <div className="flex p-1 bg-surface border border-border rounded-2xl">
              <button className="px-6 py-2.5 bg-white rounded-xl text-xs font-black text-primary shadow-soft uppercase tracking-widest">Public Profile</button>
              <button className="px-6 py-2.5 text-xs font-black text-foreground/30 hover:text-secondary transition-all uppercase tracking-widest">Preferences</button>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
           {/* Sidebar: Profile Card */}
           <div className="space-y-8">
              <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep text-center space-y-6 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
                 
                 <div className="relative inline-block mx-auto">
                    <div className="h-32 w-32 rounded-[2.5rem] bg-primary/5 border border-primary/10 flex items-center justify-center text-4xl font-black text-primary shadow-soft">
                       {user.name[0].toUpperCase()}
                    </div>
                    <button className="absolute -bottom-2 -right-2 p-3 bg-secondary text-white rounded-2xl shadow-deep hover:scale-110 transition-transform">
                       <Camera className="h-4 w-4" />
                    </button>
                 </div>

                 <div className="space-y-2">
                    <h4 className="text-xl font-black text-secondary tracking-tight">{user.name}</h4>
                    <div className="flex items-center justify-center gap-2">
                       <ShieldCheck className="h-4 w-4 text-primary" />
                       <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{user.role} Verified</span>
                    </div>
                 </div>

                 <div className="pt-6 border-t border-border grid grid-cols-2 gap-4">
                    <div className="p-4 bg-surface rounded-2xl border border-border">
                       <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1">Status</p>
                       <p className="text-xs font-black text-secondary uppercase tracking-wider">Active</p>
                    </div>
                    <div className="p-4 bg-surface rounded-2xl border border-border">
                       <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1">Node</p>
                       <p className="text-xs font-black text-secondary uppercase tracking-wider">01-Global</p>
                    </div>
                 </div>
              </div>

              {/* Stats Card */}
              <div className="bg-secondary p-8 rounded-[2.5rem] text-white space-y-6 shadow-deep">
                 <div className="flex items-center gap-3 opacity-60">
                    <Settings className="h-5 w-5" />
                    <p className="text-[10px] font-black uppercase tracking-widest">Account Oversight</p>
                 </div>
                 
                 <div className="space-y-6">
                    {user.role === 'BUYER' && (
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                             <Truck className="h-5 w-5 text-accent" />
                             <span className="text-xs font-black uppercase tracking-wider">Active Orders</span>
                          </div>
                          <span className="text-xl font-black">--</span>
                       </div>
                    )}
                    {user.role === 'AGENT' && (
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                             <CheckCircle2 className="h-5 w-5 text-accent" />
                             <span className="text-xs font-black uppercase tracking-wider">Resolved RFQs</span>
                          </div>
                          <span className="text-xl font-black">--</span>
                       </div>
                    )}
                    {user.role === 'SELLER' && (
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                             <Package className="h-5 w-5 text-accent" />
                             <span className="text-xs font-black uppercase tracking-wider">Active Inventory</span>
                          </div>
                          <span className="text-xl font-black">--</span>
                       </div>
                    )}
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-4">
                          <Building className="h-5 w-5 text-accent" />
                          <span className="text-xs font-black uppercase tracking-wider">Member Since</span>
                       </div>
                       <span className="text-xs font-black">2024</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Main Settings */}
           <div className="lg:col-span-2 space-y-10">
              <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-10">
                 <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <User className="h-5 w-5" />
                    </div>
                    <h4 className="text-xl font-black text-secondary tracking-tight">Professional Profile</h4>
                 </div>

                 <form onSubmit={handleUpdateProfile} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Full Identity Name</label>
                          <div className="relative">
                             <User className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/20" />
                             <input 
                               type="text" 
                               value={formData.name}
                               onChange={(e) => setFormData({...formData, name: e.target.value})}
                               className="w-full pl-14 pr-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                             />
                          </div>
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Contact Email</label>
                          <div className="relative">
                             <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/20" />
                             <input 
                               type="email" 
                               value={formData.email}
                               disabled
                               className="w-full pl-14 pr-6 py-4 bg-surface/50 border border-border rounded-[1.5rem] font-bold text-secondary/40 cursor-not-allowed"
                             />
                          </div>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Direct Phone Line</label>
                          <input 
                            type="text" 
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder="+1 (555) 000-0000"
                            className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Enterprise Name</label>
                          <input 
                            type="text" 
                            value={formData.businessName}
                            onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                            placeholder="Toupee Studio / Factory Name"
                            className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                          />
                       </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={isUpdating}
                      className="w-full fintech-button bg-primary text-white py-5 shadow-deep hover:bg-primary-dark flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.01]"
                    >
                       {isUpdating ? <Loader2 className="h-5 w-5 animate-spin" /> : "Save Professional Identity"}
                    </button>
                 </form>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="bg-white p-8 rounded-[2.5rem] border border-border shadow-soft space-y-6">
                    <div className="flex items-center gap-4">
                       <div className="h-10 w-10 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                         <Lock className="h-5 w-5" />
                       </div>
                       <h5 className="text-sm font-black text-secondary uppercase tracking-widest">Security</h5>
                    </div>
                    <button className="w-full py-4 bg-surface border border-border rounded-xl text-[10px] font-black text-secondary uppercase tracking-widest hover:bg-white transition-all">Reset Password</button>
                 </div>
                 
                 <div className="bg-white p-8 rounded-[2.5rem] border border-border shadow-soft space-y-6">
                    <div className="flex items-center gap-4">
                       <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                         <Bell className="h-5 w-5" />
                       </div>
                       <h5 className="text-sm font-black text-secondary uppercase tracking-widest">Notifications</h5>
                    </div>
                    <button className="w-full py-4 bg-surface border border-border rounded-xl text-[10px] font-black text-secondary uppercase tracking-widest hover:bg-white transition-all">Configure Alerts</button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
