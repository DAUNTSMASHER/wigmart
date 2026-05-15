"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-24 sm:pb-32">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:-top-12 md:-top-20 lg:-top-32" aria-hidden="true">
        <svg viewBox="0 0 1024 1024" className="absolute top-0 left-1/2 h-[64rem] w-[64rem] -translate-x-1/2">
          <circle cx="512" cy="512" r="512" fill="url(#gradient)" fillOpacity="0.1" />
          <defs>
            <radialGradient id="gradient">
              <stop stopColor="#059669" />
              <stop offset="1" stopColor="#0a2540" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center rounded-full bg-primary/5 px-4 py-1.5 text-[10px] font-black leading-6 text-primary border border-primary/10 uppercase tracking-[0.2em]">
              The Global B2B Standard
            </span>
            <h1 className="mt-8 text-4xl sm:text-7xl font-black tracking-tight text-secondary leading-[1.1]">
              The Marketplace <br className="hidden sm:block" />
              <span className="text-primary italic">In Hair Systems.</span>
            </h1>
            <p className="mt-6 text-base sm:text-xl leading-relaxed text-foreground/50 font-medium italic max-w-xl mx-auto lg:mx-0">
              WIG Mart.now connects elite hair manufacturers with certified professionals through a secure, high-fidelity supply chain node.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <Link
                href="/products"
                className="w-full sm:w-auto fintech-button bg-primary text-white text-base px-10 py-4 hover:bg-primary-dark shadow-deep flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95"
              >
                Access Inventory <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/how-it-works" className="text-[10px] font-black leading-6 text-secondary flex items-center gap-2 group uppercase tracking-[0.2em] hover:text-primary transition-all">
                The Protocol <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="relative w-full aspect-square max-w-[500px] mx-auto rounded-[3rem] overflow-hidden border border-border bg-white shadow-deep group"
          >
            <img 
              src="/homepagevideo.gif" 
              alt="Artisan Craftsmanship Showcase" 
              className="w-full h-full object-cover mix-blend-multiply opacity-90 grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
            
            {/* Professional Floating Badge */}
            <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-border shadow-medium flex items-center gap-3">
               <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5 text-primary" />
               </div>
               <div>
                  <p className="text-[9px] font-black text-secondary uppercase tracking-widest">Certified</p>
                  <p className="text-[9px] font-bold text-foreground/40 uppercase tracking-widest">Global Supply</p>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Features grid */}
        <div className="mx-auto mt-20 sm:mt-32 lg:mt-40">
          <dl className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-3">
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
                <div className="rounded-2xl bg-surface p-4 ring-1 ring-border mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-soft">
                  <feature.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <dt className="text-sm font-black text-secondary uppercase tracking-[0.2em] mb-3">{feature.name}</dt>
                <dd className="text-xs sm:text-sm leading-relaxed text-foreground/50 font-medium italic">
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
