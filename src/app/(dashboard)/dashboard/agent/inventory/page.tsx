"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { getAllProducts } from "@/lib/firebaseUtils";
import { Plus, Search, Edit2, Trash2, Package, Loader2 } from "lucide-react";
import Link from "next/link";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "sonner";

export default function AgentInventoryPage() {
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

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteDoc(doc(db, "products", id));
      setProducts(prev => prev.filter(p => p.id !== id));
      toast.success("Product deleted successfully");
    } catch (error: any) {
      toast.error("Delete failed: " + error.message);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-secondary">Inventory Management</h3>
            <p className="text-foreground/50">As an Agent, you can update product details and stock levels.</p>
          </div>
          <Link 
            href="/dashboard/agent/inventory/new" 
            className="fintech-button bg-primary text-white shadow-soft flex items-center gap-2 px-6 py-3"
          >
            <Plus className="h-5 w-5" /> Add New Product
          </Link>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
             <Loader2 className="h-12 w-12 text-primary animate-spin" />
             <p className="text-xs font-black text-foreground/20 uppercase tracking-[0.3em]">Synchronizing Central Inventory...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-[3rem] border border-border p-32 text-center shadow-soft">
             <Package className="h-20 w-20 text-foreground/10 mx-auto mb-8" />
             <h4 className="text-2xl font-black text-secondary mb-2">Inventory System Idle</h4>
             <p className="text-foreground/40 font-medium italic mb-10">No products are currently registered in the global catalog.</p>
             <Link 
               href="/dashboard/agent/inventory/new" 
               className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-soft hover:bg-primary-dark transition-all"
             >
               Add New Product <Plus className="h-5 w-5" />
             </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const stock = product.variants?.reduce((acc: number, v: any) => acc + (v.stock || 0), 0) || 0;
              return (
                <div key={product.id} className="group bg-white rounded-[2.5rem] border border-border shadow-soft hover:shadow-deep transition-all relative overflow-hidden flex flex-col">
                  {/* Image Section */}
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
                       <Link 
                         href={`/dashboard/agent/inventory/edit/${product.id}`}
                         className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-secondary hover:text-primary shadow-soft transition-colors border border-border/50"
                       >
                          <Edit2 className="h-4 w-4" />
                       </Link>
                       <button 
                         onClick={() => handleDelete(product.id)}
                         className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-red-500 hover:bg-red-50 shadow-soft transition-colors border border-border/50"
                       >
                          <Trash2 className="h-4 w-4" />
                       </button>
                    </div>
                    <div className="absolute bottom-4 left-4">
                       <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-primary uppercase tracking-widest border border-primary/10">
                          {product.category}
                       </span>
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="mb-6">
                       <h4 className="text-xl font-black text-secondary tracking-tight">{product.name}</h4>
                       <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest mt-1">Ref: {product.id.substring(0, 12)}</p>
                    </div>

                    <div className="space-y-5 mb-8">
                       <div className="space-y-2">
                          <div className="flex justify-between items-end">
                             <p className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Stock Health</p>
                             <p className="text-sm font-black text-secondary">{stock} <span className="text-[10px] font-bold text-foreground/30 uppercase">Units</span></p>
                          </div>
                          <div className="h-2 w-full bg-surface rounded-full overflow-hidden border border-border/50">
                             <div 
                               className={`h-full transition-all duration-500 ${stock < 10 ? 'bg-orange-500' : 'bg-primary'}`}
                               style={{ width: `${Math.min(100, stock / 0.5)}%` }} 
                             />
                          </div>
                       </div>
                       
                       <div className="flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10">
                          <p className="text-[10px] font-black text-primary uppercase tracking-widest">Agent Base Rate</p>
                          <p className="text-sm font-black text-primary">${product.agentMinPrice?.toFixed(2) || 'N/A'}</p>
                       </div>

                       <div className="flex items-center justify-between p-4 bg-surface rounded-2xl border border-border/50">
                          <p className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Configurations</p>
                          <p className="text-sm font-black text-secondary">{product.variants?.length || 0} Variants</p>
                       </div>
                    </div>

                    <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                       <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                          <span className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">
                             {stock > 0 ? 'Verified Available' : 'Stock Depleted'}
                          </span>
                       </div>
                       <Link 
                         href={`/products/${product.id}`}
                         className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline underline-offset-4"
                       >
                         Public View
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
