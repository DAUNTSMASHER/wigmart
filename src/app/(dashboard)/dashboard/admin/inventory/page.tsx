"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { getAllProducts } from "@/lib/firebaseUtils";
import { Search, Package, Loader2, AlertTriangle, Eye, ShieldAlert, BarChart3 } from "lucide-react";

export default function AdminInventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load inventory:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowStockCount = products.filter(p => 
    p.variants?.reduce((acc: number, v: any) => acc + (v.stock || 0), 0) < 10
  ).length;

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">System Inventory Oversight</h3>
            <p className="text-foreground/50 font-medium">Global view of all product listings across the marketplace.</p>
          </div>
          <div className="flex gap-4">
             <div className="bg-orange-50 border border-orange-100 px-6 py-4 rounded-3xl flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <div>
                   <p className="text-[10px] font-black text-orange-500/60 uppercase tracking-widest leading-none">Low Stock Warning</p>
                   <p className="text-sm font-black text-orange-500">{lowStockCount} Products</p>
                </div>
             </div>
             <div className="bg-primary/5 border border-primary/10 px-6 py-4 rounded-3xl flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" />
                <div>
                   <p className="text-[10px] font-black text-primary/60 uppercase tracking-widest leading-none">Total Value</p>
                   <p className="text-sm font-black text-primary">$124,500</p>
                </div>
             </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
             <Loader2 className="h-12 w-12 text-primary animate-spin" />
             <p className="text-xs font-black text-foreground/20 uppercase tracking-[0.3em]">Querying Global Catalog...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-[3rem] border border-border p-32 text-center shadow-soft">
             <Package className="h-20 w-20 text-foreground/10 mx-auto mb-8" />
             <h4 className="text-2xl font-black text-secondary mb-2">Global Inventory Empty</h4>
             <p className="text-foreground/40 font-medium italic">The marketplace database is currently empty.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const stock = product.variants?.reduce((acc: number, v: any) => acc + (v.stock || 0), 0) || 0;
              return (
                <div key={product.id} className="group bg-white rounded-[2.5rem] border border-border shadow-soft hover:shadow-deep transition-all relative overflow-hidden flex flex-col">
                   <div className="aspect-[16/9] bg-surface relative overflow-hidden border-b border-border">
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
                    <div className="absolute top-4 left-4">
                       <span className={`px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest border ${stock < 10 ? 'border-orange-200 text-orange-500' : 'border-primary/10 text-primary'}`}>
                          {stock < 10 ? 'Low Stock Alert' : 'Healthy Stock'}
                       </span>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-1">
                     <div className="flex justify-between items-start mb-6">
                        <div>
                           <h4 className="text-xl font-black text-secondary tracking-tight">{product.name}</h4>
                           <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest mt-1">ID: {product.id.substring(0, 12)}</p>
                        </div>
                        <button className="p-3 bg-surface rounded-xl text-foreground/30 hover:text-primary transition-colors border border-border/50">
                           <Eye className="h-4 w-4" />
                        </button>
                     </div>

                     <div className="space-y-4 mb-8">
                        <div className="flex items-center justify-between p-4 bg-surface rounded-2xl border border-border/50">
                           <p className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Global Units</p>
                           <p className="text-base font-black text-secondary">{stock}</p>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-surface rounded-2xl border border-border/50">
                           <p className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Registered Owner</p>
                           <p className="text-xs font-bold text-primary">Verified Seller #1</p>
                        </div>
                     </div>

                     <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <div className="h-2 w-2 rounded-full bg-accent" />
                           <span className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Active Listing</span>
                        </div>
                        <span className="text-[10px] font-black text-secondary/40 uppercase tracking-widest">
                           {product.variants?.length || 0} Variants
                        </span>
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
