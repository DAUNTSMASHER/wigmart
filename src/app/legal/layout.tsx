"use client";

import Navbar from "@/components/Navbar";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', size: '20px 20px' }} />
      
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-20 relative z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-black text-foreground/20 hover:text-primary transition-all mb-12 group tracking-widest"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          BACK TO HOME
        </Link>
        <div className="bg-white rounded-[3rem] border border-border shadow-deep p-12 md:p-24">
          {children}
        </div>
        <div className="mt-12 text-center">
          <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em]">
            Wig Mart Global B2B Marketplace &copy; 2024
          </p>
        </div>
      </main>
    </div>
  );
}
