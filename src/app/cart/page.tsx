"use client";

import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import Navbar from "@/components/Navbar";
import { 
  ShoppingBag, 
  Trash2, 
  Minus, 
  Plus, 
  ArrowRight, 
  ShieldCheck,
  Package,
  ChevronLeft,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import BackButton from "@/components/BackButton";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const { user, isHydrated } = useAuthStore();
  const router = useRouter();

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
         <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const totalPrice = getTotalPrice();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-10 py-12">
        <div className="mb-12 space-y-4">
           <BackButton />
           <h1 className="text-4xl font-black text-secondary tracking-tight">Shopping Bag</h1>
           <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">B2B Wholesale Procurement</p>
        </div>

        {!user ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[3rem] border border-border shadow-deep p-12 sm:p-24 text-center space-y-10"
          >
            <div className="h-28 w-28 bg-primary/5 rounded-full flex items-center justify-center mx-auto border border-primary/10">
               <ShieldCheck className="h-12 w-12 text-primary" />
            </div>
            <div className="max-w-md mx-auto space-y-4">
               <h2 className="text-2xl sm:text-3xl font-black text-secondary uppercase tracking-tight">Professional Access Required</h2>
               <p className="text-xs sm:text-sm font-medium text-foreground/40 leading-relaxed uppercase tracking-widest">
                 Please sign in to your professional account to manage your procurement and delivery details.
               </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
               <Link 
                 href="/login" 
                 className="w-full sm:w-auto fintech-button bg-secondary text-white px-12 py-5 shadow-medium hover:bg-secondary-dark"
               >
                  Sign In
               </Link>
               <Link 
                 href="/register" 
                 className="w-full sm:w-auto text-[10px] font-black text-primary hover:underline uppercase tracking-widest"
               >
                  Create Network Identity
               </Link>
            </div>
          </motion.div>
        ) : items.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[3rem] border border-border shadow-deep p-12 sm:p-24 text-center space-y-8"
          >
            <div className="h-24 w-24 bg-surface rounded-full flex items-center justify-center mx-auto border border-border border-dashed">
               <ShoppingBag className="h-10 w-10 text-foreground/10" />
            </div>
            <div className="space-y-2">
               <h2 className="text-2xl font-black text-secondary uppercase tracking-tight">Your bag is empty</h2>
               <p className="text-xs font-medium text-foreground/30 max-w-xs mx-auto leading-relaxed">
                 Select professional hair systems from the global marketplace to begin your procurement.
               </p>
            </div>
            <Link 
              href="/products" 
              className="inline-flex items-center gap-3 fintech-button bg-primary text-white px-12 py-4 shadow-medium hover:bg-primary-dark transition-all"
            >
               Browse Marketplace <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div 
                    key={`${item.id}-${item.variantId}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="group bg-white p-6 sm:p-8 rounded-[2.5rem] border border-border shadow-soft flex flex-col sm:flex-row items-center gap-8 hover:border-primary/20 transition-all"
                  >
                    <div className="h-32 w-32 rounded-[2rem] bg-surface overflow-hidden border border-border flex-shrink-0 shadow-inner">
                      {item.image ? (
                        <img src={encodeURI(item.image)} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <Package className="h-10 w-10 text-primary/10 mx-auto mt-10" />
                      )}
                    </div>

                    <div className="flex-grow text-center sm:text-left">
                       <p className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mb-1">Node Verified System</p>
                       <h3 className="text-lg font-black text-secondary tracking-tight">{item.name}</h3>
                       <p className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest mt-1">ID: {item.variantId.slice(0,8)}</p>
                       
                       <div className="flex items-center justify-center sm:justify-start gap-6 mt-6">
                          <div className="flex items-center gap-5 bg-surface border border-border rounded-2xl p-1.5 shadow-inner">
                             <button 
                               onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                               className="p-2.5 hover:bg-white rounded-xl text-foreground/30 hover:text-primary transition-all disabled:opacity-30"
                               disabled={item.quantity <= 1}
                             >
                                <Minus className="h-4 w-4" />
                             </button>
                             <span className="text-sm font-black text-secondary w-6 text-center">{item.quantity}</span>
                             <button 
                               onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                               className="p-2.5 hover:bg-white rounded-xl text-foreground/30 hover:text-primary transition-all"
                             >
                                <Plus className="h-4 w-4" />
                             </button>
                          </div>
                          <button 
                            onClick={() => removeItem(item.variantId)}
                            className="p-3 text-foreground/20 hover:text-red-500 transition-all rounded-2xl border border-transparent hover:border-red-100 hover:bg-red-50 shadow-sm"
                          >
                             <Trash2 className="h-5 w-5" />
                          </button>
                       </div>
                    </div>

                    <div className="text-center sm:text-right border-t sm:border-t-0 sm:border-l border-border pt-6 sm:pt-0 sm:pl-8">
                       <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1">Staged Total</p>
                       <p className="text-3xl font-black text-secondary tracking-tighter">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary Sidebar */}
            <div className="space-y-8">
               <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-10">
                  <h3 className="text-xl font-black text-secondary tracking-tight">Settlement Summary</h3>
                  
                  <div className="space-y-6">
                     <div className="flex justify-between items-baseline">
                        <span className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">Base Inventory</span>
                        <span className="text-xl font-black text-secondary tracking-tighter">${totalPrice.toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between items-baseline">
                        <span className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">Logistics Rate</span>
                        <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">Negotiable</span>
                     </div>
                     <div className="h-[1px] bg-border border-dashed border-b" />
                     <div className="flex justify-between items-center pt-2">
                        <span className="text-xs font-black text-secondary uppercase tracking-[0.1em]">Target Invoice</span>
                        <span className="text-4xl font-black text-primary tracking-tighter">${totalPrice.toFixed(2)}</span>
                     </div>
                  </div>

                  <Link 
                    href="/checkout"
                    className="w-full fintech-button bg-primary text-white py-6 shadow-deep hover:bg-primary-dark flex items-center justify-center gap-4 text-xs font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.01] active:scale-95"
                  >
                     Initiate Inquiry <ArrowRight className="h-5 w-5" />
                  </Link>

                  <div className="pt-10 border-t border-border flex items-start gap-4">
                     <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center text-green-600 flex-shrink-0 shadow-soft">
                        <ShieldCheck className="h-5 w-5" />
                     </div>
                     <p className="text-[10px] font-medium text-foreground/40 leading-relaxed uppercase tracking-wider">
                        Wholesale rates are secured via node encryption. Final invoice subject to logistics review.
                     </p>
                  </div>
               </div>

               <div className="bg-secondary p-10 rounded-[3rem] text-white shadow-deep space-y-6">
                  <div className="flex items-center gap-3 opacity-40">
                     <Package className="h-5 w-5" />
                     <p className="text-[10px] font-black uppercase tracking-[0.2em]">Global Logistics</p>
                  </div>
                  <p className="text-[11px] font-medium opacity-60 leading-relaxed uppercase tracking-widest">
                     Direct air-shipping to North America & EU available. Units allocated at central warehouse.
                  </p>
               </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
