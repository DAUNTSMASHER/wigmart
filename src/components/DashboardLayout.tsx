"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Truck, 
  Users, 
  Settings, 
  LogOut,
  Menu,
  X,
  CreditCard,
  BarChart3,
  Star,
  MessageSquare,
  User
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import BackButton from "./BackButton";
import { AnimatePresence, motion } from "framer-motion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, isAuthenticated, isHydrated } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();
  
  // Default to closed on mobile, open on desktop
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setIsSidebarOpen(!mobile);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close sidebar on route change for mobile
  useEffect(() => {
    if (isMobile) setIsSidebarOpen(false);
  }, [pathname, isMobile]);

  useEffect(() => {
    if (isHydrated && !isAuthenticated) {
      router.push("/login");
    }
  }, [isHydrated, isAuthenticated, router]);

  if (!isHydrated || (isAuthenticated && !user)) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-surface gap-6">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-sm font-bold text-secondary animate-pulse uppercase tracking-widest">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const menuItems = {
    BUYER: [
      { name: "Marketplace", icon: ShoppingBag, href: "/products" },
      { name: "My Orders", icon: Truck, href: "/dashboard/orders" },
      { name: "Messages", icon: MessageSquare, href: "/dashboard/messages" },
      { name: "Profile", icon: User, href: "/dashboard/profile" },
      { name: "Support", icon: Settings, href: "/dashboard/support" },
    ],
    SELLER: [
      { name: "Overview", icon: LayoutDashboard, href: "/dashboard/seller" },
      { name: "Inventory", icon: Package, href: "/dashboard/seller/inventory" },
      { name: "Messages", icon: MessageSquare, href: "/dashboard/messages" },
      { name: "Profile", icon: User, href: "/dashboard/profile" },
      { name: "Financials", icon: CreditCard, href: "/dashboard/seller/payouts" },
    ],
    AGENT: [
      { name: "Logistics", icon: LayoutDashboard, href: "/dashboard/agent" },
      { name: "Inventory", icon: Package, href: "/dashboard/agent/inventory" },
      { name: "Messages", icon: MessageSquare, href: "/dashboard/messages" },
      { name: "Profile", icon: User, href: "/dashboard/profile" },
      { name: "Performance", icon: BarChart3, href: "/dashboard/agent/incentives" },
    ],
    ADMIN: [
      { name: "Executive", icon: LayoutDashboard, href: "/dashboard/admin" },
      { name: "Messages", icon: MessageSquare, href: "/dashboard/messages" },
      { name: "User Control", icon: Users, href: "/dashboard/admin/users" },
      { name: "Inventory", icon: Package, href: "/dashboard/admin/inventory" },
      { name: "Profile", icon: User, href: "/dashboard/profile" },
    ]
  };

  const currentMenu = menuItems[user.role] || [];

  return (
    <div className="flex h-screen bg-surface overflow-hidden relative">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobile && isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-secondary/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-white border-r border-border transition-all duration-300 flex flex-col z-50",
          isMobile ? "fixed inset-y-0 left-0 shadow-2xl" : "relative",
          isSidebarOpen ? "w-72 translate-x-0" : isMobile ? "w-72 -translate-x-full" : "w-20"
        )}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <Logo size="sm" />
            {(isSidebarOpen || isMobile) && (
              <span className="text-xs font-black tracking-tight text-secondary uppercase ml-1">Toupee Mart</span>
            )}
          </Link>
          {isMobile && (
            <button onClick={() => setIsSidebarOpen(false)} className="p-1.5 text-foreground/20 hover:text-primary transition-colors">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="flex-grow p-3 space-y-1.5 overflow-y-auto custom-scrollbar">
          {currentMenu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-black transition-all group uppercase tracking-widest",
                pathname === item.href 
                  ? "bg-primary text-white shadow-soft" 
                  : "text-foreground/60 hover:bg-surface hover:text-primary"
              )}
            >
              <item.icon className={cn("h-4 w-4 shrink-0", pathname === item.href ? "text-white" : "text-foreground/40 group-hover:text-primary")} />
              {(isSidebarOpen || isMobile) && <span className="truncate">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-black text-red-500 hover:bg-red-50 transition-all uppercase tracking-widest"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {(isSidebarOpen || isMobile) && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 sm:px-10 shrink-0">
          <div className="flex items-center gap-4 sm:gap-8">
             <button 
               onClick={() => setIsSidebarOpen(!isSidebarOpen)}
               className="p-3 bg-surface border border-border rounded-2xl text-foreground/40 hover:text-primary transition-all shadow-soft"
             >
               {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
             </button>
             <div className="h-8 w-[1px] bg-border hidden sm:block" />
             <div className="hidden sm:block">
                <BackButton variant="ghost" />
             </div>
             <h2 className="text-xs font-black tracking-[0.2em] text-secondary uppercase hidden lg:block">
               {user.role} <span className="text-foreground/20 ml-2">Node / 01</span>
             </h2>
          </div>

          <div className="flex items-center gap-5">
             <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-secondary tracking-tight">{user.name}</p>
                <p className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mt-0.5">{user.role}</p>
             </div>
             <div className="h-12 w-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary font-black text-lg shadow-soft">
               {user.name[0].toUpperCase()}
             </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-grow p-4 sm:p-6 overflow-y-auto bg-surface/50">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
