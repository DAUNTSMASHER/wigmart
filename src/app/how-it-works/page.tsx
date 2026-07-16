"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { 
  UserPlus, 
  Search, 
  CreditCard, 
  ShieldCheck, 
  Truck, 
  PackageCheck,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    id: "01",
    title: "Professional Registration",
    description: "Create your B2B account with business credentials. Our team verifies your professional status to unlock wholesale pricing.",
    icon: UserPlus,
    color: "bg-blue-500",
  },
  {
    id: "02",
    title: "Explore Marketplace",
    description: "Browse through thousands of hand-crafted hair systems. Filter by base material, hair type, and artisan origin.",
    icon: Search,
    color: "bg-purple-500",
  },
  {
    id: "03",
    title: "Secure Settlement",
    description: "Pay securely via PipraPay or Stripe. Your funds are held in a secure escrow-inspired account until the order is verified.",
    icon: CreditCard,
    color: "bg-emerald-500",
  },
  {
    id: "04",
    title: "Artisan Verification",
    description: "A local Toupee Mart agent verifies the quality and specifications of your system at the source before shipment.",
    icon: ShieldCheck,
    color: "bg-amber-500",
  },
  {
    id: "05",
    title: "Tracked Logistics",
    description: "Your order is dispatched via DHL or FedEx. Monitor real-time tracking from the factory floor to your salon door.",
    icon: Truck,
    color: "bg-primary",
  },
  {
    id: "06",
    title: "Delivery & Release",
    description: "Once you receive and confirm the shipment, the artisan is settled. Guaranteed satisfaction for every unit.",
    icon: PackageCheck,
    color: "bg-indigo-500",
  }
];

import BackButton from "@/components/BackButton";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <BackButton />
          </div>
          <div className="max-w-3xl mb-24">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-8"
            >
               Platform Blueprint
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-secondary tracking-tighter leading-tight mb-8"
            >
               Seamless B2B <br />
               <span className="text-primary text-opacity-80">Supply Chain.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-foreground/50 font-medium italic leading-relaxed"
            >
               Designed specifically for hair professionals, our managed marketplace handles the complexity of global sourcing so you can focus on your clients.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-10 bg-surface rounded-[3rem] border border-border hover:border-primary/30 transition-all hover:shadow-deep flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8">
                   <span className="text-6xl font-black text-foreground/[0.03] group-hover:text-primary/5 transition-colors">{step.id}</span>
                </div>
                
                <div className={`h-14 w-14 rounded-2xl ${step.color} flex items-center justify-center text-white shadow-soft mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                   <step.icon className="h-7 w-7" />
                </div>
                
                <h3 className="text-2xl font-black text-secondary mb-4 tracking-tight">{step.title}</h3>
                <p className="text-foreground/50 font-medium leading-relaxed italic">{step.description}</p>
                
                <div className="mt-8 pt-8 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-opacity">
                   <span className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2">
                      Learn More <ArrowRight className="h-3 w-3" />
                   </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 p-12 md:p-20 bg-secondary rounded-[4rem] text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
             <h2 className="text-4xl font-black text-white mb-8 relative z-10">Ready to transform your sourcing?</h2>
             <Link 
               href="/register" 
               className="inline-flex h-16 px-10 rounded-2xl bg-primary text-white text-lg font-black uppercase tracking-widest items-center shadow-deep hover:bg-primary-dark transition-all relative z-10"
             >
               Start Buying Now
             </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
