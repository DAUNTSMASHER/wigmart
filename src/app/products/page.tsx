"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FilterSidebar from "@/components/FilterSidebar";
import { getAllProducts } from "@/lib/firebaseUtils";
import type { Product } from "@/data/mockData";
import { Loader2, ShoppingBag, Filter, X, ChevronRight, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/store/useAuthStore";
import BackButton from "@/components/BackButton";

export default function ProductsPage() {
  const { user } = useAuthStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLengths, setSelectedLengths] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await getAllProducts();
        if (!cancelled) setProducts(list);
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (selectedCategories.length > 0) {
        const match = selectedCategories.some(
          (c) =>
            p.category.toLowerCase().includes(c.toLowerCase()) ||
            c.toLowerCase().includes(p.category.toLowerCase())
        );
        if (!match) return false;
      }
      if (selectedLengths.length > 0) {
        const lengths = (p.variants ?? []).map((v) => v.length);
        const matchLen = selectedLengths.some((len) => lengths.some((lv) => lv.includes(len) || len.includes(lv)));
        if (!matchLen) return false;
      }
      return true;
    });
  }, [products, selectedCategories, selectedLengths]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      
      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-secondary/40 backdrop-blur-md z-[70] lg:hidden"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-xs bg-white z-[80] shadow-2xl lg:hidden p-8 overflow-y-auto"
            >
               <div className="flex items-center justify-between mb-10">
                  <h3 className="text-xl font-black text-secondary uppercase tracking-tight">Market Filters</h3>
                  <button onClick={() => setIsFilterOpen(false)} className="p-2 text-foreground/20 hover:text-red-500 transition-colors">
                     <X className="h-6 w-6" />
                  </button>
               </div>
               <FilterSidebar
                selectedCategories={selectedCategories}
                selectedLengths={selectedLengths}
                onToggleCategory={(option) =>
                  setSelectedCategories((prev) =>
                    prev.includes(option) ? prev.filter((c) => c !== option) : [...prev, option]
                  )
                }
                onToggleLength={(option) =>
                  setSelectedLengths((prev) =>
                    prev.includes(option) ? prev.filter((c) => c !== option) : [...prev, option]
                  )
                }
                onReset={() => {
                  setSelectedCategories([]);
                  setSelectedLengths([]);
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 py-12 lg:flex-row lg:px-10">
        <div className="hidden lg:block">
          <FilterSidebar
            selectedCategories={selectedCategories}
            selectedLengths={selectedLengths}
            onToggleCategory={(option) =>
              setSelectedCategories((prev) =>
                prev.includes(option) ? prev.filter((c) => c !== option) : [...prev, option]
              )
            }
            onToggleLength={(option) =>
              setSelectedLengths((prev) =>
                prev.includes(option) ? prev.filter((c) => c !== option) : [...prev, option]
              )
            }
            onReset={() => {
              setSelectedCategories([]);
              setSelectedLengths([]);
            }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-4">
                <BackButton />
                <div>
                  <h1 className="text-4xl font-black text-secondary tracking-tight">Marketplace</h1>
                  <p className="mt-2 text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">
                    {isLoading ? "Synchronizing Inventory…" : `${filtered.length} Professional Systems Available`}
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-surface border border-border rounded-2xl text-[10px] font-black text-secondary uppercase tracking-[0.2em] shadow-soft hover:bg-white transition-all active:scale-95"
              >
                 <SlidersHorizontal className="h-4 w-4" /> Refine Search
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[3rem] border border-border shadow-deep">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="mt-6 text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">Querying Distribution...</p>
            </div>
          ) : filtered.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[3rem] border border-border bg-surface px-8 py-24 text-center shadow-inner"
            >
              <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-soft border border-border mb-8">
                <ShoppingBag className="h-10 w-10 text-primary/20" />
              </div>
              <h2 className="text-2xl font-black text-secondary uppercase tracking-tight">Zero Matches Found</h2>
              <p className="mt-4 text-xs font-medium text-foreground/40 max-w-xs mx-auto leading-relaxed">
                Adjust your professional filters or sync the latest manufacturing data from your node.
              </p>
              <button 
                onClick={() => { setSelectedCategories([]); setSelectedLengths([]); }}
                className="mt-8 text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:underline"
              >
                Clear All Parameters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product, i) => (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col overflow-hidden rounded-[2.5rem] border border-border bg-white shadow-soft transition-all hover:shadow-deep hover:-translate-y-1 hover:border-primary/20"
                >
                  <Link href={`/products/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-surface border-b border-border">
                    {product.images?.[0] ? (
                      <img
                        src={encodeURI(product.images[0])}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ShoppingBag className="h-14 w-14 text-primary/10" />
                      </div>
                    )}
                    <div className="absolute top-6 left-6">
                       <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black text-primary uppercase tracking-[0.2em] shadow-medium border border-primary/5">
                          {product.category}
                       </span>
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col p-8">
                    <h2 className="text-xl font-black text-secondary tracking-tight">
                      <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-4 line-clamp-2 flex-1 text-[11px] font-medium text-foreground/40 italic leading-relaxed">
                      {product.description}
                    </p>
                    <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                      <div className="flex flex-col">
                        {user && (user.role === 'BUYER' || user.role === 'AGENT' || user.role === 'ADMIN') ? (
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-black text-primary tracking-tighter">
                              ${Math.min(...(product.variants?.map(v => v.price) || [199])).toFixed(2)}
                            </span>
                            <span className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">WSL</span>
                          </div>
                        ) : user?.role === 'SELLER' ? (
                          <div className="px-4 py-1.5 bg-secondary/5 rounded-xl text-[9px] font-black text-secondary/40 uppercase tracking-[0.2em] w-fit border border-secondary/5">
                             Protective Rate
                          </div>
                        ) : (
                          <div className="px-4 py-1.5 bg-secondary/5 rounded-xl text-[9px] font-black text-secondary/40 uppercase tracking-[0.2em] w-fit border border-secondary/5">
                             Locked
                          </div>
                        )}
                        <div className="flex items-center gap-2 mt-3">
                           <div className="h-2 w-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_rgba(255,107,0,0.4)]" />
                           <span className="text-[9px] font-black text-accent uppercase tracking-[0.2em]">Verified Supply</span>
                        </div>
                      </div>
                      <Link
                        href={`/products/${product.id}`}
                        className="h-14 w-14 rounded-2xl bg-secondary text-white flex items-center justify-center shadow-deep hover:bg-secondary-dark transition-all hover:scale-105 active:scale-95 group/btn"
                      >
                         <ChevronRight className="h-6 w-6 transition-transform group-hover/btn:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
