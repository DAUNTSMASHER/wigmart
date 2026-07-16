"use client";

import Link from "next/link";
import { ShoppingCart, User, Search, Menu, LogOut, LayoutDashboard, X, ChevronRight, MessageSquare, Package, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/useAuthStore";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter, usePathname } from "next/navigation";
import Logo from "./Logo";
import { useCartStore } from "@/store/useCartStore";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { getTotalItems } = useCartStore();
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navLinks = [
    { name: "Marketplace", href: "/products", icon: Package },
    { name: "How it Works", href: "/how-it-works", icon: ShieldCheck },
  ];

  return (
    <nav className="sticky top-0 z-[60] w-full border-b border-border bg-white/90 backdrop-blur-xl shrink-0">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center group transition-transform hover:scale-105 active:scale-95">
            <Logo size="md" />
            <span className="text-sm font-black tracking-tight text-secondary uppercase ml-2.5 hidden sm:block">Toupee Mart</span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className={cn(
                  "text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:text-primary",
                  pathname === link.href ? "text-primary" : "text-secondary/60"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-6">
          <div className="hidden sm:flex items-center gap-2">
            <button className="p-3 text-secondary/40 hover:text-primary transition-all rounded-2xl hover:bg-surface">
              <Search className="h-5 w-5" />
            </button>
          </div>

          <Link href="/cart" className="p-3 text-secondary/40 hover:text-primary transition-all relative rounded-2xl hover:bg-surface group">
            <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
            {mounted && getTotalItems() > 0 && (
              <span className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary text-[9px] font-black text-white flex items-center justify-center border-2 border-white animate-in zoom-in duration-300">
                {getTotalItems()}
              </span>
            )}
          </Link>

          <div className="h-8 w-[1px] bg-border mx-2 hidden sm:block" />

          {isAuthenticated ? (
            <div className="hidden lg:flex items-center gap-4">
               <Link 
                href={user?.role === 'ADMIN' ? '/dashboard/admin' : user?.role === 'SELLER' ? '/dashboard/seller' : user?.role === 'AGENT' ? '/dashboard/agent' : '/dashboard/orders'}
                className="flex items-center gap-3 p-1.5 pr-5 bg-surface border border-border rounded-full transition-all hover:border-primary/30 group shadow-soft"
              >
                <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-black text-xs uppercase shadow-medium">
                  {user?.name?.[0]}
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-secondary leading-none uppercase tracking-widest">{user?.name}</p>
                  <p className="text-[8px] font-bold text-primary/60 uppercase tracking-widest mt-1">Portal Active</p>
                </div>
              </Link>
            </div>
          ) : (
            <div className="hidden lg:flex items-center gap-6">
              <Link href="/login" className="text-[10px] font-black text-secondary/60 uppercase tracking-[0.2em] hover:text-primary transition-colors">
                Sign In
              </Link>
              <Link 
                href="/register" 
                className="fintech-button bg-primary text-white hover:bg-primary-dark shadow-medium py-2 px-4 text-[10px] font-black uppercase tracking-wider"
              >
                Join Network
              </Link>
            </div>
          )}

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-3 text-secondary/40 hover:text-primary transition-all rounded-2xl hover:bg-surface lg:hidden"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-secondary/40 backdrop-blur-md z-[70] lg:hidden"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white z-[80] shadow-2xl lg:hidden flex flex-col"
            >
              <div className="h-16 flex items-center justify-between px-6 border-b border-border">
                <div className="flex items-center gap-2">
                  <Logo size="sm" />
                  <span className="text-xs font-black tracking-tight text-secondary uppercase">Toupee Mart</span>
                </div>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-secondary/40 hover:text-red-500 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                <div className="space-y-4">
                  <p className="text-[9px] font-black text-foreground/20 uppercase tracking-[0.3em] mb-6">Navigation</p>
                  {navLinks.map((link) => (
                    <Link 
                      key={link.name}
                      href={link.href}
                      className="flex items-center justify-between group py-2"
                    >
                      <div className="flex items-center gap-5">
                         <div className="h-12 w-12 bg-surface rounded-2xl flex items-center justify-center text-secondary/30 group-hover:bg-primary group-hover:text-white transition-all shadow-soft">
                            <link.icon className="h-5 w-5" />
                         </div>
                         <span className="text-sm font-black text-secondary uppercase tracking-widest">{link.name}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-foreground/10 group-hover:text-primary transition-all" />
                    </Link>
                  ))}
                </div>

                <div className="h-[1px] bg-border border-dashed border-b" />

                <div className="space-y-6">
                   <p className="text-[9px] font-black text-foreground/20 uppercase tracking-[0.3em] mb-6">Identity</p>
                   {isAuthenticated ? (
                     <div className="space-y-4">
                        <Link 
                          href={user?.role === 'ADMIN' ? '/dashboard/admin' : user?.role === 'SELLER' ? '/dashboard/seller' : user?.role === 'AGENT' ? '/dashboard/agent' : '/dashboard/orders'}
                          className="flex items-center gap-5 p-5 bg-surface border border-border rounded-3xl group transition-all hover:border-primary/30"
                        >
                           <div className="h-14 w-14 rounded-2xl bg-primary text-white flex items-center justify-center font-black text-lg uppercase shadow-medium">
                              {user?.name?.[0]}
                           </div>
                           <div className="flex-grow">
                              <p className="text-sm font-black text-secondary uppercase tracking-widest">{user?.name}</p>
                              <p className="text-[9px] font-bold text-primary/60 uppercase tracking-widest mt-1">Access Professional Portal</p>
                           </div>
                           <ChevronRight className="h-5 w-5 text-foreground/10 group-hover:text-primary transition-all" />
                        </Link>
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center gap-4 px-6 py-4 text-red-500 font-black text-xs uppercase tracking-widest hover:bg-red-50 rounded-2xl transition-all"
                        >
                           <LogOut className="h-5 w-5" /> Sign Out from Network
                        </button>
                     </div>
                   ) : (
                     <div className="grid grid-cols-1 gap-4">
                        <Link 
                          href="/login" 
                          className="w-full py-5 bg-surface border border-border text-secondary font-black text-xs uppercase tracking-widest rounded-2xl text-center hover:bg-white transition-all"
                        >
                           Professional Sign In
                        </Link>
                        <Link 
                          href="/register" 
                          className="w-full py-5 bg-primary text-white font-black text-xs uppercase tracking-widest rounded-2xl text-center shadow-deep hover:bg-primary-dark transition-all"
                        >
                           Join Global Network
                        </Link>
                     </div>
                   )}
                </div>
              </div>

              <div className="p-8 border-t border-border bg-surface/30">
                 <div className="flex items-center gap-4 text-foreground/20">
                    <ShieldCheck className="h-5 w-5" />
                    <p className="text-[9px] font-black uppercase tracking-[0.2em]">End-to-End Secure Platform</p>
                 </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
