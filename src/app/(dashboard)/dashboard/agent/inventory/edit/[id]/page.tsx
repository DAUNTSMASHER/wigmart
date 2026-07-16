"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  ArrowLeft, 
  Upload, 
  Plus, 
  X, 
  ChevronRight,
  Info,
  ShieldCheck,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { uploadProductImage } from "@/lib/firebaseUtils";
import { toast } from "sonner";

export default function AgentEditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    variants: [] as any[]
  });

  useEffect(() => {
    async function loadProduct() {
      try {
        const snap = await getDoc(doc(db, "products", productId));
        if (snap.exists()) {
          const data = snap.data();
          setFormData({
            name: data.name || "",
            category: data.category || "Lace Front Toupees",
            description: data.description || "",
            variants: data.variants || []
          });
          setImages(data.images || []);
        } else {
          toast.error("Product not found");
          router.push("/dashboard/agent/inventory");
        }
      } catch (error: any) {
        toast.error("Error loading product: " + error.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadProduct();
  }, [productId, router]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadProductImage(productId, file);
      setImages(prev => [...prev, url]);
      toast.success("Image uploaded");
    } catch (error: any) {
      toast.error("Upload failed: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      toast.error("At least one image is required.");
      return;
    }

    setIsSaving(true);
    try {
      await updateDoc(doc(db, "products", productId), {
        ...formData,
        images,
        updatedAt: new Date().toISOString()
      });
      
      toast.success("Product updated successfully!");
      router.push("/dashboard/agent/inventory");
    } catch (error: any) {
      toast.error("Update failed: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="h-96 flex flex-col items-center justify-center gap-4">
           <Loader2 className="h-10 w-10 text-primary animate-spin" />
           <p className="text-xs font-black text-foreground/40 uppercase tracking-widest">Loading Product Details...</p>
        </div>
      </DashboardLayout>
    );
  }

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
            <h3 className="text-3xl font-black text-secondary tracking-tight">Edit Product</h3>
            <p className="text-foreground/50 font-medium">Modify details for <span className="text-primary">{formData.name}</span></p>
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
          </div>

          <div className="flex items-center justify-end gap-6">
             <button type="button" onClick={() => router.back()} className="px-8 py-4 rounded-2xl font-black text-foreground/40 hover:text-secondary transition-colors uppercase tracking-widest text-xs">
                Cancel
             </button>
             <button 
               type="submit" 
               disabled={isSaving}
               className="fintech-button bg-primary text-white px-12 py-4 shadow-medium hover:bg-primary-dark flex items-center gap-3 text-sm font-black uppercase tracking-widest"
             >
                {isSaving ? (
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Save Changes <ChevronRight className="h-5 w-5" /></>
                )}
             </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
