"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { getAllProducts } from "@/lib/firebaseUtils";
import { ShoppingBag, X, Plus, Check, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BuyerComparePage() {
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [showSelector, setShowSelector] = useState(false);

  useEffect(() => {
    async function load() {
      const data = await getAllProducts();
      setAllProducts(data);
    }
    load();
  }, []);

  const comparedProducts = allProducts.filter(p => comparedIds.includes(p.id));

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Product Comparison</h3>
            <p className="text-foreground/50 font-medium">Evaluate specifications side-by-side to find your perfect fit.</p>
          </div>
          <button 
            onClick={() => setShowSelector(true)}
            className="fintech-button bg-primary text-white shadow-soft flex items-center gap-3 px-8 py-4 text-sm font-black uppercase tracking-widest"
          >
            <Plus className="h-5 w-5" /> Add Product
          </button>
        </div>

        {comparedProducts.length === 0 ? (
          <div className="p-32 text-center bg-white rounded-[3rem] border border-border border-dashed">
             <div className="max-w-md mx-auto space-y-6">
                <div className="h-20 w-20 bg-surface rounded-3xl flex items-center justify-center mx-auto text-primary">
                   <ShoppingBag className="h-10 w-10 opacity-20" />
                </div>
                <h4 className="text-xl font-black text-secondary uppercase tracking-widest">Compare & Choose</h4>
                <p className="text-sm font-medium text-foreground/40">Select up to 3 hair systems to compare their hair origin, density, base types, and pricing.</p>
                <button 
                  onClick={() => setShowSelector(true)}
                  className="text-sm font-black text-primary uppercase tracking-widest flex items-center gap-2 mx-auto hover:underline"
                >
                   Open Marketplace Catalog <ArrowRight className="h-4 w-4" />
                </button>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
             {comparedProducts.map((product) => (
               <div key={product.id} className="bg-white rounded-[2.5rem] border border-border shadow-deep overflow-hidden flex flex-col relative group">
                  <button 
                    onClick={() => setComparedIds(prev => prev.filter(id => id !== product.id))}
                    className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur-md rounded-xl flex items-center justify-center text-red-500 shadow-soft z-10 border border-border opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                     <X className="h-5 w-5" />
                  </button>
                  
                  <div className="aspect-[4/3] bg-surface relative">
                     {product.images?.[0] ? (
                       <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                     ) : (
                       <div className="h-full w-full flex items-center justify-center text-primary/10">
                          <ShoppingBag className="h-16 w-16" />
                       </div>
                     )}
                     <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/20 to-transparent">
                        <span className="px-3 py-1 bg-primary text-white rounded-full text-[10px] font-black uppercase tracking-widest">
                          {product.category}
                        </span>
                     </div>
                  </div>

                  <div className="p-8 space-y-8 flex-1">
                     <h4 className="text-xl font-black text-secondary leading-tight">{product.name}</h4>
                     
                     <div className="space-y-4 pt-4 border-t border-border">
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Base Type</span>
                           <span className="text-xs font-bold text-secondary">Silk Base</span>
                        </div>
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Hair Origin</span>
                           <span className="text-xs font-bold text-secondary">European Remy</span>
                        </div>
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Density</span>
                           <span className="text-xs font-bold text-secondary">130% Med-Light</span>
                        </div>
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Availability</span>
                           <span className="flex items-center gap-1.5 text-xs font-black text-accent uppercase tracking-widest">
                              <Check className="h-3.5 w-3.5" /> Ready to Ship
                           </span>
                        </div>
                     </div>

                     <div className="pt-6">
                        <Link 
                          href={`/products/${product.id}`}
                          className="fintech-button w-full bg-secondary text-white py-4 text-xs font-black uppercase tracking-widest shadow-medium text-center"
                        >
                           View Listing
                        </Link>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        )}

        {/* Product Selector Modal */}
        {showSelector && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
             <div className="absolute inset-0 bg-secondary/80 backdrop-blur-sm" onClick={() => setShowSelector(false)} />
             <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-deep flex flex-col max-h-[80vh] overflow-hidden">
                <div className="p-8 border-b border-border flex items-center justify-between">
                   <h4 className="text-xl font-black text-secondary tracking-tight">Select Product to Compare</h4>
                   <button onClick={() => setShowSelector(false)}><X className="h-6 w-6 text-foreground/30" /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                   {allProducts.map((product) => (
                     <button
                       key={product.id}
                       disabled={comparedIds.includes(product.id)}
                       onClick={() => {
                         if (comparedIds.length < 3) {
                           setComparedIds([...comparedIds, product.id]);
                           setShowSelector(false);
                         }
                       }}
                       className={`p-4 flex items-center gap-4 rounded-2xl border border-border transition-all text-left ${comparedIds.includes(product.id) ? 'opacity-40 cursor-not-allowed' : 'hover:bg-surface'}`}
                     >
                        <div className="h-12 w-12 rounded-xl bg-surface border border-border overflow-hidden shrink-0">
                           {product.images?.[0] && <img src={product.images[0]} className="h-full w-full object-cover" />}
                        </div>
                        <div className="flex-1 min-w-0">
                           <p className="text-xs font-black text-secondary truncate">{product.name}</p>
                           <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest mt-0.5">{product.category}</p>
                        </div>
                        {comparedIds.includes(product.id) ? <Check className="h-5 w-5 text-accent" /> : <Plus className="h-5 w-5 text-primary" />}
                     </button>
                   ))}
                </div>
             </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
