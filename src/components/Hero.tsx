"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-6 pb-12 sm:pt-12 sm:pb-16">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:-top-12 md:-top-20 lg:-top-32" aria-hidden="true">
        <svg viewBox="0 0 1024 1024" className="absolute top-0 left-1/2 h-[64rem] w-[64rem] -translate-x-1/2">
          <circle cx="512" cy="512" r="512" fill="url(#gradient)" fillOpacity="0.1" />
          <defs>
            <radialGradient id="gradient">
              <stop stopColor="#0284c7" />
              <stop stopColor="#1e293b" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center rounded-full bg-primary/5 px-3 py-1 text-[10px] font-black leading-5 text-primary border border-primary/10 uppercase tracking-[0.2em]">
              The Global B2B Standard
            </span>
            <h1 className="mt-4 text-4xl sm:text-6xl font-black tracking-tight text-secondary leading-[1.1]">
              The Marketplace <br className="hidden sm:block" />
              <span className="text-accent italic">In Toupee Systems.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-foreground/60 font-medium max-w-xl mx-auto lg:mx-0">
              Toupee Mart connects elite manufacturers with certified professionals through a secure, high-fidelity supply chain node.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/products"
                className="w-full sm:w-auto fintech-button bg-primary text-white text-xs px-6 py-3 hover:bg-primary-dark shadow-medium flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95"
              >
                Access Inventory <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/how-it-works" className="text-[10px] font-black leading-6 text-secondary flex items-center gap-2 group uppercase tracking-[0.2em] hover:text-accent transition-all">
                The Protocol <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="relative w-full aspect-square max-w-[440px] mx-auto rounded-2xl overflow-hidden border border-border bg-white shadow-medium group"
          >
            <img 
              src="/homepagevideo.gif" 
              alt="Artisan Craftsmanship Showcase" 
              className="w-full h-full object-cover mix-blend-multiply opacity-90 grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
            
            {/* Professional Floating Badge */}
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-border shadow-soft flex items-center gap-2.5">
               <div className="h-8 w-8 bg-accent/10 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="h-4 w-4 text-accent" />
               </div>
               <div>
                  <p className="text-[9px] font-black text-secondary uppercase tracking-widest">Certified</p>
                  <p className="text-[9px] font-bold text-foreground/40 uppercase tracking-widest">Global Supply</p>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Features grid */}
        <div className="mx-auto mt-12 sm:mt-16 lg:mt-20">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-3">
            {[
              {
                name: 'Secure Settlement',
                description: 'Transactions are held in elite escrow until professional delivery is confirmed across the network.',
                icon: ShieldCheck,
              },
              {
                name: 'Managed Logistics',
                description: 'Our certified agents handle all logistics, from the factory floor to your professional door.',
                icon: Zap,
              },
              {
                name: 'Global Node',
                description: 'Connecting top manufacturers with international professionals through an optimized supply node.',
                icon: Globe,
              },
            ].map((feature, i) => (
              <motion.div 
                key={feature.name} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left group"
              >
                <div className="rounded-xl bg-surface p-3 ring-1 ring-border mb-4 group-hover:bg-primary group-hover:text-white transition-all shadow-soft">
                  <feature.icon className="h-5 w-5 text-accent group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <dt className="text-xs font-black text-secondary uppercase tracking-[0.2em] mb-2">{feature.name}</dt>
                <dd className="text-xs sm:text-sm leading-relaxed text-foreground/60 font-medium">
                  {feature.description}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
