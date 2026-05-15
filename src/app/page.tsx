"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { ArrowRight, Star, ShoppingBag, Truck, Loader2, ShieldCheck, Zap, Globe, Package } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getAllProducts } from "@/lib/firebaseUtils";
import { motion } from "framer-motion";
import Logo from "@/components/Logo";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const products = await getAllProducts();
        const categories = ['Skin Systems', 'Lace Front', 'Toupees', 'Custom'];
        const featured = categories.map(cat => {
          const prod = products.find(p => p.category.includes(cat) || cat.includes(p.category));
          return prod || null;
        }).filter(Boolean);
        
        setFeaturedProducts(featured as any[]);
      } catch (error) {
        console.error("Failed to load featured products:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadFeatured();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Featured Products */}
        <section className="py-20 sm:py-32 bg-surface/50">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20 text-center md:text-left">
              <div className="space-y-4">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Direct Inventory</span>
                <h2 className="text-3xl sm:text-5xl font-black text-secondary tracking-tight">Wholesale Collections</h2>
                <p className="text-foreground/40 text-sm font-medium italic">Global systems staged for immediate B2B dispatch.</p>
              </div>
              <Link href="/products" className="text-[10px] font-black text-primary uppercase tracking-[0.2em] flex items-center justify-center md:justify-start gap-3 group hover:underline">
                Explore Full Inventory <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[3rem] border border-border shadow-soft">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="mt-4 text-[9px] font-black text-foreground/20 uppercase tracking-widest">Querying Node...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                {featuredProducts.slice(0, 3).map((product, i) => (
                  <motion.div 
                    key={product.id} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-white rounded-[2.5rem] border border-border overflow-hidden p-6 shadow-soft hover:shadow-deep transition-all hover:-translate-y-1 hover:border-primary/20"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface transition-transform group-hover:scale-[1.02] duration-700 shadow-inner">
                      {product.images && product.images.length > 0 ? (
                        <img 
                          src={encodeURI(product.images[0])} 
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ShoppingBag className="h-12 w-12 text-primary/10" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4">
                         <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[8px] font-black text-secondary uppercase tracking-[0.2em] shadow-soft">
                            {product.category}
                         </span>
                      </div>
                    </div>
                    <div className="mt-6 space-y-4">
                      <h3 className="text-lg font-black text-secondary uppercase tracking-tight">{product.name}</h3>
                      <div className="pt-4 border-t border-border flex items-center justify-between">
                         <span className="text-[9px] font-black text-primary uppercase tracking-widest">Verified B2B Supply</span>
                         <Link href={`/products/${product.id}`} className="h-10 w-10 rounded-xl bg-surface border border-border flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all shadow-soft group/btn">
                            <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-0.5 transition-transform" />
                         </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Value Proposition */}
        <section className="py-24 sm:py-32 bg-secondary text-white overflow-hidden relative">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight uppercase">
                  Industry Excellence <br className="hidden sm:block" />
                  <span className="text-primary italic">Managed.</span>
                </h2>
                <p className="mt-8 text-base sm:text-lg leading-relaxed text-white/50 font-medium italic">
                  We orchestrate a secure ecosystem of trust, logistics, and quality control that removes all friction from global hair system procurement.
                </p>
                <div className="mt-12 space-y-10">
                  {[
                    { title: 'Identity Verified', desc: 'Every supply node is verified before entering the network.', icon: ShieldCheck },
                    { title: 'Escrow Settlement', desc: 'Secure B2B payment protocols for global transactions.', icon: ShoppingBag },
                    { title: 'Global Logistics', desc: 'Managed shipping from the factory floor to your professional door.', icon: Truck },
                  ].map((item, i) => (
                    <motion.div 
                      key={item.title} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex flex-col sm:flex-row items-center lg:items-start gap-6"
                    >
                      <div className="flex-none h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center shadow-soft border border-white/5">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-2">{item.title}</h4>
                        <p className="text-white/40 text-sm font-medium italic leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="aspect-square max-w-[500px] mx-auto rounded-[4rem] bg-white overflow-hidden shadow-deep group relative p-2"
                >
                   <img 
                     src="/WIG.gif" 
                     alt="Artisan Showcase" 
                     className="w-full h-full object-cover mix-blend-multiply opacity-80"
                   />
                   <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none" />
                </motion.div>
              </div>
            </div>
          </div>
          
          <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.03] pointer-events-none">
             <Logo size="xl" />
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-border py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-16 mb-20">
            <div className="space-y-8 w-full lg:w-auto text-center lg:text-left flex flex-col items-center lg:items-start">
              <Link href="/" className="flex flex-col items-center lg:items-start gap-4">
                <Logo size="md" />
                <span className="text-2xl font-black text-secondary tracking-tighter uppercase">
                   WIG Mart.now
                </span>
              </Link>
              <p className="text-sm text-foreground/40 max-w-xs leading-relaxed font-medium italic uppercase tracking-widest">
                The global B2B standard for elite hair systems. High-fidelity supply chain infrastructure.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 w-full sm:w-auto text-center sm:text-left">
               <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.3em]">Network</h4>
                  <ul className="space-y-3">
                     <li><Link href="/products" className="text-[10px] font-bold text-foreground/40 hover:text-primary uppercase tracking-widest">Marketplace</Link></li>
                     <li><Link href="/register" className="text-[10px] font-bold text-foreground/40 hover:text-primary uppercase tracking-widest">Join Identity</Link></li>
                  </ul>
               </div>
               <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.3em]">Legal Node</h4>
                  <ul className="space-y-3">
                     <li><Link href="/legal/privacy" className="text-[10px] font-bold text-foreground/40 hover:text-primary uppercase tracking-widest">Privacy Protocol</Link></li>
                     <li><Link href="/legal/terms" className="text-[10px] font-bold text-foreground/40 hover:text-primary uppercase tracking-widest">Terms of Use</Link></li>
                  </ul>
               </div>
            </div>
          </div>
          <div className="pt-10 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-[9px] font-black text-foreground/20 uppercase tracking-[0.3em]">
              © 2024 Wig Mart.now Global Infrastructure.
            </p>
            <div className="flex items-center gap-4 bg-surface px-4 py-1.5 rounded-full border border-border shadow-soft">
               <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
               <span className="text-[8px] font-black text-secondary uppercase tracking-widest">Node Node/01 Online</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
