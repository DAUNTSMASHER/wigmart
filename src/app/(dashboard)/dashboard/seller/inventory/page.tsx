"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { getSellerInventory } from "@/lib/firebaseUtils";
import { Plus, Search, Edit2, Trash2, Package, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";

export default function SellerInventoryPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    if (!user) return;

    async function loadProducts() {
      try {
        const data = await getSellerInventory(user!.id);
        setProducts(data);
      } catch (error) {
        console.error("Failed to load inventory:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, [user]);

  const sellerProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">Inventory Vault</h3>
            <p className="text-foreground/50 text-sm font-bold uppercase tracking-widest mt-1">Manage your global supply chain assets</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20" />
              <input
                type="text"
                placeholder="Filter catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-6 py-4 bg-white border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all text-sm font-bold w-64 shadow-soft"
              />
            </div>
            <Link 
              href="/dashboard/seller/inventory/new" 
              className="fintech-button bg-primary text-white shadow-deep py-4 px-8 flex items-center gap-3 font-black uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-all"
            >
              <Plus className="h-5 w-5" /> List New Product
            </Link>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
             <Loader2 className="h-12 w-12 text-primary animate-spin" />
             <p className="text-xs font-black text-foreground/20 uppercase tracking-[0.3em]">Accessing Inventory Database...</p>
          </div>
        ) : sellerProducts.length === 0 ? (
          <div className="bg-white rounded-[3rem] border-2 border-dashed border-border p-32 text-center">
             <Package className="h-20 w-20 text-foreground/10 mx-auto mb-8" />
             <h4 className="text-2xl font-black text-secondary mb-2">Inventory Empty</h4>
             <p className="text-foreground/40 font-medium italic mb-10">You haven&apos;t listed any professional hair systems yet.</p>
             <Link 
               href="/dashboard/seller/inventory/new" 
               className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-soft hover:bg-primary-dark transition-all"
             >
               Create First Listing <Plus className="h-5 w-5" />
             </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {sellerProducts.map((product) => {
              const totalStock = product.variants.reduce((acc: number, v: any) => acc + v.stock, 0);
              return (
                <div key={product.id} className="group bg-white rounded-[2.5rem] border border-border shadow-soft hover:shadow-deep transition-all relative overflow-hidden flex flex-col">
                  {/* Image Header */}
                  <div className="aspect-[16/10] bg-surface relative overflow-hidden border-b border-border">
                    {product.images?.[0] ? (
                      <img 
                        src={encodeURI(product.images[0])} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package className="h-12 w-12 text-primary/10" />
                      </div>
                    )}
                    <div className="absolute top-4 right-4 flex gap-2 translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                       <button className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-secondary hover:text-primary shadow-soft transition-colors border border-border/50">
                          <Edit2 className="h-4 w-4" />
                       </button>
                       <button className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-red-500 hover:bg-red-50 shadow-soft transition-colors border border-border/50">
                          <Trash2 className="h-4 w-4" />
                       </button>
                    </div>
                    <div className="absolute bottom-4 left-4">
                       <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-primary uppercase tracking-widest border border-primary/10">
                          {product.category}
                       </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-4">
                       <h4 className="text-xl font-black text-secondary tracking-tight">{product.name}</h4>
                       <div className="text-right">
                          <p className="text-[10px] font-black text-foreground/20 uppercase tracking-widest">Global SKU</p>
                          <p className="text-[10px] font-bold text-secondary">#INV-{product.id.slice(0,6)}</p>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                       <div className="p-4 bg-surface rounded-2xl border border-border/50">
                          <p className="text-[9px] font-black text-foreground/40 uppercase tracking-widest mb-1">Total Stock</p>
                          <p className="text-lg font-black text-secondary">{totalStock} <span className="text-[10px] font-bold text-foreground/30">Units</span></p>
                       </div>
                       <div className="p-4 bg-surface rounded-2xl border border-border/50">
                          <p className="text-[9px] font-black text-foreground/40 uppercase tracking-widest mb-1">Variants</p>
                          <p className="text-lg font-black text-secondary">{product.variants.length} <span className="text-[10px] font-bold text-foreground/30">Types</span></p>
                       </div>
                    </div>

                    <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                       <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${totalStock > 20 ? 'bg-green-500' : 'bg-orange-500'} animate-pulse`} />
                          <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">
                             {totalStock > 20 ? 'In Stock' : 'Low Inventory'}
                          </span>
                       </div>
                       <Link 
                         href={`/products/${product.id}`}
                         className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline underline-offset-4"
                       >
                         View Public Listing
                       </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
