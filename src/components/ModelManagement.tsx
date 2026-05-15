"use client";

import { useState, useEffect } from "react";
import { getAllProducts, updateProduct, uploadProductImage } from "@/lib/firebaseUtils";
import { Edit2, Save, X, Upload, Loader2, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ModelManagement() {
  const [products, setProducts] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ name: "", description: "", images: [] as string[] });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setIsLoading(true);
    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleEdit = (product: any) => {
    setEditingId(product.id);
    setEditForm({
      name: product.name,
      description: product.description || "",
      images: product.images || [],
    });
  };

  const handleSave = async () => {
    if (!editingId) return;
    setIsSaving(true);
    try {
      await updateProduct(editingId, {
        description: editForm.description,
        images: editForm.images,
      });
      setEditingId(null);
      await loadProducts();
    } catch (error) {
      console.error("Save failed:", error);
      alert("Failed to save changes.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0] || !editingId) return;
    setUploading(true);
    try {
      const url = await uploadProductImage(editingId, e.target.files[0]);
      if (url) {
        setEditForm(prev => ({
          ...prev,
          images: [...prev.images, url]
        }));
      }
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    setEditForm(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  if (isLoading) {
    return (
      <div className="p-12 text-center">
        <Loader2 className="h-10 w-10 text-primary animate-spin mx-auto mb-4" />
        <p className="text-sm text-foreground/50 font-medium">Loading inventory...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <motion.div
            key={product.id}
            layoutId={product.id}
            className="bg-white rounded-3xl border border-border shadow-soft overflow-hidden group hover:shadow-medium transition-all"
          >
            <div className="aspect-[4/3] bg-surface relative overflow-hidden">
              <img
                src={product.images?.[0] || "/placeholder.png"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  onClick={() => handleEdit(product)}
                  className="bg-white text-secondary p-3 rounded-2xl shadow-soft hover:scale-110 transition-transform"
                >
                  <Edit2 className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <h4 className="font-bold text-secondary">{product.name}</h4>
              <p className="text-xs text-foreground/50 mt-1 line-clamp-2">
                {product.description || "No description provided."}
              </p>
              <div className="flex items-center gap-2 mt-4 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">
                <ImageIcon className="h-3 w-3" /> {product.images?.length || 0} Images
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {editingId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white w-full max-w-2xl rounded-3xl shadow-deep overflow-hidden"
            >
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h4 className="font-bold text-secondary">Edit Model: {editForm.name}</h4>
                <button onClick={() => setEditingId(null)} className="p-2 hover:bg-surface rounded-full transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                {/* Description */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary ml-1">Description</label>
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    placeholder="Describe the hair system..."
                  />
                </div>

                {/* Images */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between ml-1">
                    <label className="text-sm font-bold text-secondary">Gallery</label>
                    <label className="cursor-pointer text-xs font-bold text-primary hover:underline flex items-center gap-1">
                      {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
                      {uploading ? "Uploading..." : "Add Image"}
                      <input type="file" className="hidden" onChange={handleImageUpload} disabled={uploading} accept="image/*" />
                    </label>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    {editForm.images.map((img, i) => (
                      <div key={i} className="aspect-square rounded-xl bg-surface relative group overflow-hidden border border-border">
                        <img src={img} className="w-full h-full object-cover" />
                        <button
                          onClick={() => removeImage(i)}
                          className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-surface border-t border-border flex justify-end gap-3">
                <button
                  onClick={() => setEditingId(null)}
                  className="px-6 py-2.5 rounded-2xl font-bold text-foreground/60 hover:text-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="fintech-button bg-primary text-white py-2.5 px-8 shadow-soft flex items-center gap-2"
                >
                  {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
