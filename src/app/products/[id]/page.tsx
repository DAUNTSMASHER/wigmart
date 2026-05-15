"use client";

import { use, useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { getProductById, startConversation } from "@/lib/firebaseUtils";
import { 
  ArrowLeft, 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Star,
  Check,
  ChevronRight,
  Info,
  Loader2,
  ChevronLeft,
  ShoppingCart,
  Package,
  MessageSquare
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import BackButton from "@/components/BackButton";
import { toast } from "sonner";
import { useCartStore } from "@/store/useCartStore";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { user } = useAuthStore();
  const { addItem } = useCartStore();
  const router = useRouter();
  const { id } = use(params);
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await getProductById(id);
        setProduct(data);
        if (data && (data as any).variants.length > 0) {
          setSelectedVariant((data as any).variants[0]);
        }
      } catch (error) {
        console.error("Failed to load product:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;
    
    addItem({
      id: product.id,
      name: product.name,
      price: selectedVariant.price,
      image: product.images?.[0] || "",
      variantId: selectedVariant.id,
      variantName: `${selectedVariant.length} / ${selectedVariant.color} / ${selectedVariant.baseType}`,
      quantity: 1
    });

    toast.success(`${product.name} added to bag`, {
      description: "Item successfully staged for checkout.",
      action: {
        label: "View Bag",
        onClick: () => router.push("/cart")
      }
    });
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!product || !selectedVariant) return <div className="min-h-screen flex items-center justify-center text-foreground/40 font-bold uppercase tracking-widest">Product Details Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <BackButton className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="aspect-square rounded-[2.5rem] bg-surface overflow-hidden border border-border flex items-center justify-center">
              {product.images && product.images.length > 0 ? (
                <img 
                  src={encodeURI(product.images[0])} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package className="h-32 w-32 text-primary/10" />
              )}
            </div>
          </div>

          {/* Details column */}
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-4">{product.category}</span>
            <h1 className="text-4xl font-black text-secondary tracking-tight mb-6">{product.name}</h1>
            
            <div className="flex items-center gap-6 mb-10">
               {user && (user.role === 'BUYER' || user.role === 'AGENT' || user.role === 'ADMIN') ? (
                 <div className="flex items-baseline gap-1">
                   <span className="text-4xl font-black text-primary tracking-tighter">
                     ${selectedVariant.price.toFixed(2)}
                   </span>
                   <span className="text-[10px] font-bold text-foreground/20 uppercase">Wholesale</span>
                 </div>
               ) : user?.role === 'SELLER' ? (
                 <div className="px-4 py-2 bg-secondary/5 rounded-xl text-[11px] font-black text-secondary/40 uppercase tracking-widest border border-secondary/5">
                   Protective Rate
                 </div>
               ) : (
                 <div className="px-4 py-2 bg-secondary/5 rounded-xl text-[11px] font-black text-secondary/40 uppercase tracking-widest border border-secondary/5">
                   Sign in for rate
                 </div>
               )}
               <div className="h-8 w-[1px] bg-border" />
               <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${selectedVariant.stock > 0 ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
                  <span className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">
                    {selectedVariant.stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
               </div>
            </div>

            <p className="text-foreground/50 leading-relaxed font-medium mb-12 italic">
              &quot;{product.description}&quot;
            </p>

            <div className="space-y-8 mb-12">
               <div>
                  <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest mb-4 block">Select Configuration</label>
                  <div className="flex flex-wrap gap-3">
                      {product.variants.map((v: any) => (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          className={`px-5 py-3 rounded-2xl border text-xs font-black uppercase tracking-widest transition-all ${
                            selectedVariant.id === v.id 
                              ? "border-primary bg-primary text-white shadow-soft" 
                              : "border-border hover:border-primary/30 text-foreground/40 bg-surface/50"
                          }`}
                        >
                         {v.length} / {v.color}
                       </button>
                     ))}
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4 p-8 bg-surface rounded-[2rem] border border-border">
                  {[
                    { label: 'Base', value: selectedVariant.baseType },
                    { label: 'Length', value: selectedVariant.length },
                    { label: 'Density', value: selectedVariant.density },
                    { label: 'Hair', value: selectedVariant.hairType },
                  ].map(spec => (
                    <div key={spec.label}>
                       <span className="text-[9px] uppercase font-black text-foreground/20 block mb-1 tracking-widest">{spec.label}</span>
                       <span className="text-xs font-black text-secondary uppercase tracking-wider">{spec.value}</span>
                    </div>
                  ))}
               </div>
            </div>

             <div className="flex flex-col sm:flex-row gap-4 mb-12">
                {user ? (
                  <button
                    onClick={handleAddToCart}
                    disabled={selectedVariant.stock <= 0}
                    className="flex-grow fintech-button bg-primary text-white py-5 shadow-medium hover:bg-primary-dark flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest disabled:opacity-50 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Add to Shopping Bag
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="flex-grow fintech-button bg-secondary text-white py-5 shadow-medium hover:bg-secondary-dark flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 text-center"
                  >
                    Sign In to Order
                  </Link>
                )}
             </div>

             <div className="flex items-center justify-between p-8 bg-surface rounded-[2rem] border border-border">
                <div className="flex items-center gap-5">
                   <div className="h-12 w-12 rounded-full bg-white shadow-soft flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-primary" />
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Global Concierge</p>
                      <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">Custom Orders & Bulk</p>
                   </div>
                </div>
                <button 
                  onClick={async () => {
                    if (!user) {
                      router.push("/login");
                      return;
                    }
                    try {
                      const convId = await startConversation(
                        [user.id, "system_agent"], // Defaulting to system agent
                        [user.name, "Global Supply Agent"]
                      );
                      router.push(`/dashboard/messages?active=${convId}`);
                    } catch (error) {
                      console.error("Failed to start conversation:", error);
                    }
                  }}
                  className="fintech-button bg-white text-secondary border border-border px-6 py-2.5 text-[9px] font-black uppercase tracking-widest shadow-soft hover:bg-surface transition-all"
                >
                   Consult
                </button>
             </div>

             {/* Reviews section inside the details column */}
             <div className="space-y-8 pt-12 mt-12 border-t border-border">
                <div className="flex items-center justify-between">
                   <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.3em]">Market Sentiment</h4>
                   <div className="flex items-center gap-2 text-primary font-black">
                      <Star className="h-4 w-4 fill-primary" />
                      <span className="text-xs">4.9 / 5.0</span>
                   </div>
                </div>
                
                <div className="space-y-6">
                   {[
                     { user: "Elite Salon NYC", score: 5, date: "3 days ago", text: "The skin system is incredibly natural. Our clients are amazed at the thinness and durability." },
                     { user: "Master Barber John", score: 4, date: "1 week ago", text: "Density is perfect. Color match is exact to the natural black 1B. Fast shipping too." },
                   ].map((rev, i) => (
                     <div key={i} className="space-y-3 pb-6 border-b border-border/50 last:border-0">
                        <div className="flex items-center justify-between">
                           <p className="text-[10px] font-black text-secondary uppercase tracking-widest">{rev.user}</p>
                           <div className="flex gap-0.5">
                              {[...Array(5)].map((_, idx) => (
                                <Star key={idx} className={`h-3 w-3 ${idx < rev.score ? 'text-primary fill-primary' : 'text-foreground/10'}`} />
                              ))}
                           </div>
                        </div>
                        <p className="text-[11px] font-medium text-foreground/40 leading-relaxed italic">&quot;{rev.text}&quot;</p>
                        <p className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest">{rev.date}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
