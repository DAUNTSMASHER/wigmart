"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { 
  ArrowLeft, 
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  MapPin,
  FileText,
  Loader2,
  HelpCircle,
  Printer
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { createOrder, getAgentName } from "@/lib/firebaseUtils";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "sonner";
import BackButton from "@/components/BackButton";

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [mounted, setMounted] = useState(false);
  const [assignedAgentName, setAssignedAgentName] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    targetPrice: 0,
    note: ""
  });

  useEffect(() => {
    setMounted(true);
    if (items.length > 0) {
      setFormData(prev => ({ ...prev, targetPrice: getTotalPrice() }));
    }
  }, [items, getTotalPrice]);

  if (!mounted) return null;
  if (items.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface p-8">
        <h1 className="text-xl font-black text-secondary uppercase tracking-widest mb-6">Shopping Bag Empty</h1>
        <Link href="/products" className="fintech-button bg-primary text-white px-8 py-3 shadow-soft hover:scale-105 transition-all">
          Browse Marketplace
        </Link>
      </div>
    );
  }

  const handleCreateInquiry = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (!formData.address || !formData.phone || !formData.city || !formData.fullName) {
      setStep(1); // Auto-navigate back to shipping if details are missing
      toast.error("Please complete all shipping destination details");
      return;
    }

    setIsProcessing(true);
    console.log("Starting inquiry submission for user:", user.id);
    try {
      const orderData = {
        buyerId: user.id,
        buyerName: formData.fullName || user.name,
        items: items.map(item => ({
          productId: item.id,
          name: item.name,
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: getTotalPrice(),
        requestedPrice: Number(formData.targetPrice),
        shippingAddress: formData.address,
        city: formData.city,
        country: formData.country,
        phone: formData.phone,
        postalCode: formData.postalCode,
        paymentMethod: "inquiry_negotiation"
      };
      
      console.log("Creating order with data:", orderData);
      const order = await createOrder(orderData);
      console.log("Order created successfully:", order.id);

      console.log("Fetching agent name for:", order.agentId);
      const agentName = await getAgentName(order.agentId);
      
      setAssignedAgentName(agentName);
      setOrderId(order.id);
      setStep(3);
      clearCart();
      toast.success("Inquiry Submitted Successfully");
    } catch (error: any) {
      console.error("CRITICAL: Inquiry submission failed:", error);
      toast.error(`Inquiry Error: ${error.message || "An unexpected error occurred during dispatch"}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadReceipt = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-6 mb-10 print:hidden">
          <BackButton fallbackPath="/cart" />
          <div>
            <h1 className="text-3xl font-black text-secondary tracking-tight">Invoice Inquiry</h1>
            <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] mt-1">B2B Negotiation Phase</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Flow */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
// ... (rest of step 1)
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <h2 className="text-xl font-black text-secondary tracking-tight">Shipping Destination</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Full Name</label>
                        <input 
                          type="text" 
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          placeholder="Recipient Name" 
                          className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Direct Contact</label>
                        <input 
                          type="text" 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="+1 (555) 000-0000" 
                          className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Street Address</label>
                      <input 
                        type="text" 
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        placeholder="Global Shipping Location" 
                        className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20" 
                      />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                      <input 
                        type="text" 
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                        placeholder="City" 
                        className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20" 
                      />
                      <input 
                        type="text" 
                        value={formData.postalCode}
                        onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                        placeholder="Postal Code" 
                        className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20" 
                      />
                      <input 
                        type="text" 
                        value={formData.country}
                        onChange={(e) => setFormData({...formData, country: e.target.value})}
                        placeholder="Country" 
                        className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20 md:col-span-1 col-span-2" 
                      />
                    </div>
                  </div>

                  <button 
                    onClick={() => setStep(2)}
                    className="w-full fintech-button bg-secondary text-white py-5 shadow-deep hover:bg-secondary-dark flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.01]"
                  >
                    Set Budget & Terms <ChevronRight className="h-5 w-5" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <DollarSign className="h-5 w-5" />
                      </div>
                      <h2 className="text-xl font-black text-secondary tracking-tight">Negotiation Parameters</h2>
                    </div>

                    <div className="p-8 bg-surface rounded-[2rem] border border-border space-y-6">
                       <div className="space-y-2">
                          <div className="flex items-center justify-between px-4">
                             <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Requested Invoice Total (Target Price)</label>
                             <HelpCircle className="h-4 w-4 text-foreground/20" />
                          </div>
                          <div className="relative">
                             <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-primary">$</span>
                             <input 
                               type="number" 
                               value={formData.targetPrice}
                               onChange={(e) => setFormData({...formData, targetPrice: Number(e.target.value)})}
                               className="w-full pl-12 pr-6 py-5 bg-white border border-border rounded-2xl font-black text-2xl text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all" 
                             />
                          </div>
                          <p className="text-[10px] font-medium text-foreground/40 px-4 mt-2 italic">
                            Enter your target budget for this inventory. Agents will review and may provide a counter-offer based on logistics and stock availability.
                          </p>
                       </div>

                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Note to Supply Agent (Optional)</label>
                          <textarea 
                            value={formData.note}
                            onChange={(e) => setFormData({...formData, note: e.target.value})}
                            placeholder="Special requests, custom lengths, or logistics preferences..." 
                            className="w-full px-6 py-4 bg-white border border-border rounded-2xl font-bold text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all h-32 resize-none"
                          />
                       </div>
                    </div>

                    <div className="p-6 bg-secondary/5 rounded-2xl border border-secondary/10 flex gap-4">
                       <ShieldCheck className="h-6 w-6 text-secondary" />
                       <p className="text-[10px] font-bold text-secondary/60 leading-relaxed uppercase tracking-wider">
                          Upon submission, this order moves to 'Inquiry Status'. No payment is required until both parties agree on the final quoted price.
                       </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => setStep(1)}
                      className="px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-foreground/40 hover:text-secondary transition-colors"
                    >
                      Modify Shipping
                    </button>
                    <button 
                      onClick={handleCreateInquiry}
                      disabled={isProcessing}
                      className="flex-grow fintech-button bg-primary text-white py-5 shadow-deep hover:bg-primary-dark flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest disabled:opacity-70 transition-all hover:scale-[1.01]"
                    >
                      {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : "Submit Inquiry to Agents"} <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-12 sm:p-20 rounded-[3.5rem] border border-border shadow-deep text-center space-y-10 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-primary/20" />
                  
                  <div className="h-24 w-24 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-600 relative">
                    <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20" />
                    <CheckCircle2 className="h-12 w-12 relative z-10" />
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-3xl font-black text-secondary tracking-tight">Inquiry Dispatched</h2>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">B2B Procurement Phase 01</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-xl mx-auto p-8 bg-surface rounded-[2rem] border border-border">
                     <div className="space-y-1">
                        <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Inquiry Identifier</p>
                        <p className="text-sm font-black text-secondary">#{orderId.slice(-12).toUpperCase()}</p>
                     </div>
                     <div className="space-y-1">
                        <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Assigned Consultant</p>
                        <p className="text-sm font-black text-primary">{assignedAgentName}</p>
                     </div>
                     <div className="space-y-1">
                        <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Target Invoice</p>
                        <p className="text-sm font-black text-secondary">${Number(formData.targetPrice).toFixed(2)}</p>
                     </div>
                     <div className="space-y-1">
                        <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Staged Items</p>
                        <p className="text-sm font-black text-secondary">Negotiation Active</p>
                     </div>
                  </div>
                  
                  <div className="max-w-md mx-auto space-y-6">
                     <p className="text-xs font-medium text-foreground/50 leading-relaxed uppercase tracking-widest">
                        Your request has been routed to <span className="font-black text-primary">{assignedAgentName}</span>. They will review your terms and contact you via the professional dashboard to finalize the settlement.
                     </p>
                     <div className="h-px w-20 bg-border mx-auto" />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button 
                      onClick={downloadReceipt}
                      className="w-full sm:w-auto fintech-button bg-white text-secondary border border-border px-10 py-4 shadow-soft hover:bg-surface flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest transition-all"
                    >
                      <Printer className="h-4 w-4" /> Download Receipt
                    </button>
                    <Link 
                      href="/dashboard/orders" 
                      className="w-full sm:w-auto fintech-button bg-secondary text-white px-10 py-4 shadow-deep hover:bg-secondary-dark text-xs font-black uppercase tracking-widest transition-all"
                    >
                      Enter Dashboard
                    </Link>
                  </div>

                  <div className="pt-6">
                     <p className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest">
                        Node Verified • Global Supply Chain Interface
                     </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Summary */}
          {step < 3 && (
            <div className="space-y-6">
              <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-8 sticky top-24">
                <h2 className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.3em]">Selected Inventory</h2>
                
                <div className="space-y-6">
                   {items.map((item) => (
                    <div key={item.variantId} className="flex items-center gap-5 pb-6 border-b border-border last:border-0 last:pb-0">
                      <div className="h-16 w-16 rounded-2xl bg-surface border border-border overflow-hidden shrink-0 flex items-center justify-center">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <FileText className="h-6 w-6 text-foreground/10" />
                        )}
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-xs font-black text-secondary truncate uppercase tracking-wider">{item.name}</p>
                        <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-widest mt-1">
                          Qty: {item.quantity} • {item.variantName}
                        </p>
                      </div>
                    </div>
                   ))}
                </div>

                <div className="pt-8 space-y-4 border-t border-border">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-foreground/40">
                    <span>Market Value</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-black pt-4 border-t border-border">
                    <span className="text-secondary tracking-tight">Your Budget</span>
                    <span className="text-primary tracking-tighter">${Number(formData.targetPrice).toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-5 bg-surface rounded-[1.8rem] border border-border flex items-start gap-4">
                   <div className="h-8 w-8 bg-white rounded-full shadow-soft flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                   </div>
                   <div>
                      <p className="text-[9px] font-black text-secondary uppercase tracking-[0.2em] mb-1">Elite B2B Protocol</p>
                      <p className="text-[9px] font-medium text-foreground/40 leading-relaxed italic">
                        No financial commitment required at this stage.
                      </p>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
