"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  ArrowLeft, 
  Upload, 
  Plus, 
  X, 
  ChevronRight,
  Info
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { addNewProduct } from "@/lib/firebaseUtils";

export default function NewProductPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Skin Systems");
  const [description, setDescription] = useState("");
  const [variants, setVariants] = useState<any[]>([
    { id: "v1", sku: "", model: "", baseType: "", size: "Standard", color: "", curl: "Straight", density: "130%", length: "", hairType: "Remy", hairOrigin: "Indian", laceType: "Swiss Lace", stock: 10, price: 199 }
  ]);

  const handleAddVariant = () => {
    setVariants([...variants, { ...variants[0], id: `v${variants.length + 1}` }]);
  };

  const handleUpdateVariant = (index: number, field: string, value: any) => {
    const updated = [...variants];
    updated[index][field] = value;
    setVariants(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsLoading(true);
    try {
      await addNewProduct({
        name,
        sellerId: user.id,
        category,
        description,
        images: [], // For now, we'll implement image upload in a separate step or leave it empty
        variants: variants.map(v => ({
          ...v,
          price: Number(v.price),
          stock: Number(v.stock)
        }))
      });
      alert("Product successfully added to marketplace!");
      router.push("/dashboard/seller/inventory");
    } catch (err) {
      console.error("Failed to add product:", err);
      alert("Failed to add product.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard/seller/inventory" 
            className="p-2 bg-white border border-border rounded-xl text-foreground/40 hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h3 className="text-2xl font-bold text-secondary">List New Product</h3>
            <p className="text-sm text-foreground/50">Add a new toupee or hair system to the central inventory.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* General Information */}
          <div className="bg-white p-8 rounded-3xl border border-border shadow-soft space-y-6">
            <h4 className="font-bold text-secondary flex items-center gap-2">
               <Info className="h-5 w-5 text-primary" /> General Information
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-secondary ml-1">Product Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Superior Silk Base Lace Front"
                    className="w-full px-4 py-3 bg-surface border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-secondary ml-1">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none"
                  >
                     <option>Lace Front Toupees</option>
                     <option>Full Lace Systems</option>
                     <option>Skin Systems</option>
                     <option>Toupees</option>
                  </select>
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-sm font-semibold text-secondary ml-1">Description</label>
               <textarea
                 rows={4}
                 required
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}
                 placeholder="Describe the quality, hair origin, and features..."
                 className="w-full px-4 py-3 bg-surface border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
               />
            </div>
          </div>

          {/* Media Upload (Placeholder for now) */}
          <div className="bg-white p-8 rounded-3xl border border-border shadow-soft space-y-6">
            <h4 className="font-bold text-secondary flex items-center gap-2">
               <Upload className="h-5 w-5 text-primary" /> Product Images & Video
            </h4>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               <button type="button" className="aspect-square rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-2 hover:bg-surface transition-colors group">
                  <Plus className="h-6 w-6 text-foreground/20 group-hover:text-primary" />
                  <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Add Media</span>
               </button>
            </div>
            <p className="text-[10px] text-foreground/40">Upload up to 10 high-quality photos and 1 video showcasing the product.</p>
          </div>

          {/* Inventory Variants */}
          <div className="bg-white p-8 rounded-3xl border border-border shadow-soft space-y-6">
            <div className="flex items-center justify-between">
               <h4 className="font-bold text-secondary">Stock Variants</h4>
               <button 
                 type="button" 
                 onClick={handleAddVariant}
                 className="text-sm font-bold text-primary flex items-center gap-1"
               >
                  <Plus className="h-4 w-4" /> Add Variant
               </button>
            </div>
            
            <div className="space-y-4">
               {variants.map((variant, index) => (
                 <div key={variant.id} className="p-6 bg-surface rounded-2xl border border-border space-y-6 relative">
                    {variants.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => setVariants(variants.filter((_, i) => i !== index))}
                        className="absolute top-4 right-4 text-foreground/20 hover:text-red-500 transition-colors"
                      >
                         <X className="h-4 w-4" />
                      </button>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       <div className="space-y-1">
                          <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Length</label>
                          <input 
                            type="text" 
                            required
                            value={variant.length}
                            onChange={(e) => handleUpdateVariant(index, 'length', e.target.value)}
                            placeholder='18"' 
                            className="w-full px-3 py-2 bg-white border border-border rounded-xl text-sm" 
                          />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Color</label>
                          <input 
                            type="text" 
                            required
                            value={variant.color}
                            onChange={(e) => handleUpdateVariant(index, 'color', e.target.value)}
                            placeholder="Natural Black" 
                            className="w-full px-3 py-2 bg-white border border-border rounded-xl text-sm" 
                          />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Price ($)</label>
                          <input 
                            type="number" 
                            required
                            value={variant.price}
                            onChange={(e) => handleUpdateVariant(index, 'price', e.target.value)}
                            placeholder="349" 
                            className="w-full px-3 py-2 bg-white border border-border rounded-xl text-sm" 
                          />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Initial Stock</label>
                          <input 
                            type="number" 
                            required
                            value={variant.stock}
                            onChange={(e) => handleUpdateVariant(index, 'stock', e.target.value)}
                            placeholder="10" 
                            className="w-full px-3 py-2 bg-white border border-border rounded-xl text-sm" 
                          />
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       <div className="space-y-1">
                          <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Model/SKU</label>
                          <input 
                            type="text" 
                            required
                            value={variant.sku}
                            onChange={(e) => handleUpdateVariant(index, 'sku', e.target.value)}
                            placeholder="SK-001" 
                            className="w-full px-3 py-2 bg-white border border-border rounded-xl text-sm" 
                          />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Base Type</label>
                          <input 
                            type="text" 
                            required
                            value={variant.baseType}
                            onChange={(e) => handleUpdateVariant(index, 'baseType', e.target.value)}
                            placeholder="Silk Base" 
                            className="w-full px-3 py-2 bg-white border border-border rounded-xl text-sm" 
                          />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Density</label>
                          <input 
                            type="text" 
                            required
                            value={variant.density}
                            onChange={(e) => handleUpdateVariant(index, 'density', e.target.value)}
                            placeholder="150%" 
                            className="w-full px-3 py-2 bg-white border border-border rounded-xl text-sm" 
                          />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Hair Origin</label>
                          <input 
                            type="text" 
                            required
                            value={variant.hairOrigin}
                            onChange={(e) => handleUpdateVariant(index, 'hairOrigin', e.target.value)}
                            placeholder="Brazilian" 
                            className="w-full px-3 py-2 bg-white border border-border rounded-xl text-sm" 
                          />
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="flex justify-end gap-4">
             <button type="button" onClick={() => router.back()} className="px-8 py-3 rounded-full font-bold text-foreground/40 hover:text-secondary transition-colors">
                Cancel
             </button>
             <button 
               type="submit" 
               disabled={isLoading}
               className="fintech-button bg-primary text-white px-12 py-3 shadow-medium hover:bg-primary-dark flex items-center gap-2"
             >
                {isLoading ? "Saving..." : "Submit to Marketplace"} <ChevronRight className="h-5 w-5" />
             </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
