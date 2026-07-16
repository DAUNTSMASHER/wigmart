"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  ArrowLeft, 
  Upload, 
  Plus, 
  X, 
  ChevronRight,
  Info,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { doc, setDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { uploadProductImage } from "@/lib/firebaseUtils";
import { toast } from "sonner";

export default function AgentNewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    category: "Lace Front Toupees",
    description: "",
    variants: [
      { id: "v1", length: "18\"", color: "1B", price: 299, stock: 5, sku: "", baseSize: "8x10", density: "130%", hairOrigin: "Indian Remy" }
    ]
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Temporary ID for storage path
      const tempId = `temp-${Date.now()}`;
      const url = await uploadProductImage(tempId, file);
      setImages(prev => [...prev, url]);
      toast.success("Image uploaded successfully");
    } catch (error: any) {
      toast.error("Upload failed: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      toast.error("Please upload at least one image.");
      return;
    }

    setIsLoading(true);
    try {
      const newProductRef = doc(collection(db, "products"));
      await setDoc(newProductRef, {
        ...formData,
        images,
        id: newProductRef.id,
        createdAt: new Date().toISOString(),
        status: "pending_approval",
        agentListed: true
      });
      
      toast.success("Product listed for review!");
      router.push("/dashboard/agent/inventory");
    } catch (error: any) {
      toast.error("Failed to save product: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-10 pb-20">
        <div className="flex items-center gap-6">
          <Link 
            href="/dashboard/agent/inventory" 
            className="h-12 w-12 flex items-center justify-center bg-white border border-border rounded-2xl text-foreground/40 hover:text-primary transition-all hover:shadow-soft group"
          >
            <ArrowLeft className="h-6 w-6 group-hover:-translate-x-0.5 transition-transform" />
          </Link>
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">List New Product</h3>
            <p className="text-foreground/50 font-medium">As an Agent, your listings are verified before becoming public.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* General Information */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-border shadow-deep space-y-8">
            <h4 className="text-sm font-black text-secondary uppercase tracking-[0.2em] flex items-center gap-3">
               <span className="h-8 w-8 rounded-xl bg-primary/5 flex items-center justify-center">
                 <Info className="h-4 w-4 text-primary" />
               </span> 
               General Details
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-xs font-black text-secondary uppercase tracking-widest ml-1">Product Title</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Ultra-Thin Skin System"
                    className="w-full px-5 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-medium"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-black text-secondary uppercase tracking-widest ml-1">Category</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-5 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all appearance-none font-medium"
                  >
                     <option>Lace Front Toupees</option>
                     <option>Full Lace Systems</option>
                     <option>Skin Systems</option>
                     <option>Toupees</option>
                     <option>Custom Orders</option>
                  </select>
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-xs font-black text-secondary uppercase tracking-widest ml-1">Marketplace Description</label>
               <textarea
                 rows={5}
                 required
                 value={formData.description}
                 onChange={(e) => setFormData({...formData, description: e.target.value})}
                 placeholder="Provide detailed specifications, hair type, and maintenance instructions..."
                 className="w-full px-5 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all resize-none font-medium"
               />
            </div>
          </div>

          {/* Media Upload */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-border shadow-deep space-y-8">
            <h4 className="text-sm font-black text-secondary uppercase tracking-[0.2em] flex items-center gap-3">
               <span className="h-8 w-8 rounded-xl bg-primary/5 flex items-center justify-center">
                 <Upload className="h-4 w-4 text-primary" />
               </span> 
               Media Gallery
            </h4>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {images.map((url, i) => (
                 <div key={i} className="aspect-square rounded-3xl border border-border overflow-hidden relative group">
                    <img src={url} alt="Product" className="h-full w-full object-cover" />
                    <button 
                      type="button" 
                      onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                      className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                 </div>
               ))}

               {images.length < 10 && (
                 <label className="aspect-square rounded-3xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-3 hover:bg-surface transition-all group hover:border-primary/30 cursor-pointer">
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                    <div className="h-12 w-12 rounded-full bg-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {uploading ? <Loader2 className="h-6 w-6 text-primary animate-spin" /> : <Plus className="h-6 w-6 text-primary" />}
                    </div>
                    <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">{uploading ? "Uploading..." : "Upload Files"}</span>
                 </label>
               )}
            </div>
            <div className="flex items-start gap-3 p-4 bg-surface rounded-2xl border border-border/50">
               <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
               <p className="text-[11px] font-medium text-foreground/60 leading-relaxed">
                 Agents must upload at least 3 high-resolution photos showing the front, back, and base of the hair system. Video walk-through is highly recommended.
               </p>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-border shadow-deep space-y-8">
            <div className="flex items-center justify-between">
               <h4 className="text-sm font-black text-secondary uppercase tracking-[0.2em]">Inventory Variants</h4>
               <button type="button" className="text-xs font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
                  <Plus className="h-4 w-4" /> Add Variant
               </button>
            </div>
            
            <div className="space-y-6">
               <div className="p-8 bg-surface rounded-3xl border border-border space-y-8 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-primary opacity-20 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-1">Length</label>
                        <input type="text" placeholder='18"' className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-bold focus:border-primary outline-none" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-1">Color Code</label>
                        <input type="text" placeholder="1B" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-bold focus:border-primary outline-none" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-1">Price ($)</label>
                        <input type="number" placeholder="299" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-bold focus:border-primary outline-none" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-1">In Stock</label>
                        <input type="number" placeholder="5" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-bold focus:border-primary outline-none" />
                     </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-1">SKU</label>
                        <input type="text" placeholder="AGT-001" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-bold focus:border-primary outline-none" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-1">Base Size</label>
                        <input type="text" placeholder="8x10" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-bold focus:border-primary outline-none" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-1">Density</label>
                        <input type="text" placeholder="130%" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-bold focus:border-primary outline-none" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-1">Hair Material</label>
                        <input type="text" placeholder="Indian Remy" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-bold focus:border-primary outline-none" />
                     </div>
                  </div>
               </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-6 bg-secondary/5 rounded-[2rem] border border-secondary/10">
             <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-soft">
                   <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <div>
                   <p className="text-sm font-black text-secondary uppercase tracking-widest">Verification Required</p>
                   <p className="text-xs font-medium text-foreground/50">This product will be pending admin approval.</p>
                </div>
             </div>
             <div className="flex gap-4">
                <button type="button" onClick={() => router.back()} className="px-8 py-4 rounded-2xl font-black text-foreground/40 hover:text-secondary transition-colors uppercase tracking-widest text-xs">
                   Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="fintech-button bg-primary text-white px-12 py-4 shadow-medium hover:bg-primary-dark flex items-center gap-3 text-sm font-black uppercase tracking-widest"
                >
                   {isLoading ? (
                     <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                   ) : (
                     <>Post to Marketplace <ChevronRight className="h-5 w-5" /></>
                   )}
                </button>
             </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
