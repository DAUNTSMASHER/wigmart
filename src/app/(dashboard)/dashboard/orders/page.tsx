"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  ShoppingBag, 
  Clock, 
  Package, 
  Truck, 
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Loader2,
  MessageSquare,
  Search,
  User as UserIcon,
  Zap,
  Shield,
  ArrowRight,
  Download
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { getUserOrders, startConversation } from "@/lib/firebaseUtils";
import BackButton from "@/components/BackButton";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import Invoice from "@/components/Invoice";

export default function MyOrdersPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  useEffect(() => {
    if (!user) return;
    
    async function fetchOrders() {
      try {
        const data = await getUserOrders(user!.id);
        setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchOrders();
  }, [user]);

  const handleMessageAgent = async (order: any) => {
    if (!user) return;
    try {
      const convId = await startConversation(
        [user.id, order.agentId || "system_agent"],
        [user.name, "Global Supply Agent"]
      );
      router.push(`/dashboard/messages?active=${convId}`);
    } catch (error) {
      toast.error("Failed to start conversation");
    }
  };

  const getStatusStyle = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'shipped': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'delivered': return 'bg-green-50 text-green-600 border-green-100';
      case 'pending_verification': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'shipped_ready': return 'bg-green-100 text-green-700 border-green-200';
      case 'inquiry_pending': return 'bg-primary/10 text-primary border-primary/20 animate-pulse';
      case 'awaiting_buyer_approval': return 'bg-accent/10 text-accent border-accent/20';
      case 'awaiting_payment': return 'bg-secondary text-white border-secondary shadow-soft';
      default: return 'bg-surface text-foreground/40 border-border';
    }
  };

  const getStatusLabel = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'inquiry_pending': return 'AWAITING AGENT REVIEW';
      case 'awaiting_buyer_approval': return 'QUOTE RECEIVED';
      case 'awaiting_payment': return 'READY FOR PAYMENT';
      case 'pending_verification': return 'PAYMENT UNDER REVIEW';
      case 'shipped_ready': return 'PACKING FOR SHIPMENT';
      case 'shipped': return 'IN TRANSIT';
      default: return status?.replace(/_/g, ' ')?.toUpperCase() || 'UNKNOWN';
    }
  };

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    getStatusLabel(o.status).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-6">
            <BackButton />
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-100 rounded-full">
                 <Shield className="h-3.5 w-3.5 text-green-600" />
                 <span className="text-[9px] font-black text-green-600 uppercase tracking-widest">Verified Hair Professional</span>
              </div>
              <div>
                <h3 className="text-3xl font-black text-secondary tracking-tight">Procurement Ledger</h3>
                <p className="text-foreground/50 font-medium italic mt-1">Track your B2B inquiries, quotes, and active shipments.</p>
              </div>
            </div>
          </div>
          
          <div className="relative w-full md:w-80 group">
             <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/20 group-focus-within:text-primary transition-colors" />
             <input 
               type="text"
               placeholder="Search Order ID or Status..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-12 pr-6 py-4 bg-white border border-border rounded-2xl text-xs font-bold text-secondary outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-soft"
             />
          </div>
        </div>

        <div className="space-y-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2rem] border border-border shadow-deep">
               <Loader2 className="h-12 w-12 text-primary animate-spin" />
               <p className="mt-6 text-[10px] font-black text-foreground/30 uppercase tracking-[0.3em]">Syncing Global Ledger...</p>
            </div>
          ) : filteredOrders.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[2rem] border border-border shadow-deep p-16 text-center space-y-6"
            >
               <div className="h-20 w-20 bg-surface rounded-full flex items-center justify-center mx-auto border border-border border-dashed">
                  <ShoppingBag className="h-10 w-10 text-foreground/10" />
               </div>
               <div className="space-y-2">
                  <h4 className="text-xl font-black text-secondary uppercase tracking-tight">No Transactions Found</h4>
                  <p className="text-xs font-medium text-foreground/30 max-w-xs mx-auto leading-relaxed">
                    Begin your procurement by selecting professional hair systems from the global marketplace.
                  </p>
               </div>
               <Link href="/products" className="inline-flex items-center gap-3 fintech-button bg-primary text-white px-10 py-4 shadow-medium hover:bg-primary-dark transition-all">
                  Browse Marketplace <ArrowRight className="h-4 w-4" />
               </Link>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredOrders.map((order, i) => (
                  <motion.div 
                    key={order.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-[1.5rem] border border-border shadow-soft overflow-hidden group hover:border-primary/20 hover:shadow-medium transition-all"
                  >
                    <div className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex items-center gap-8">
                          <div className="h-20 w-20 rounded-3xl bg-surface flex items-center justify-center text-primary border border-border group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                              <ShoppingBag className="h-10 w-10" />
                          </div>
                          <div>
                              <div className="flex flex-wrap items-center gap-4">
                                <span className="text-lg font-black text-secondary tracking-tight">Order #{order.id.slice(-6).toUpperCase()}</span>
                                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black border uppercase tracking-[0.1em] ${getStatusStyle(order.status)}`}>
                                    {getStatusLabel(order.status)}
                                </span>
                              </div>
                              <div className="flex items-center gap-6 mt-2 text-[10px] text-foreground/30 font-black uppercase tracking-widest">
                                <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-primary/40" /> {order.date}</span>
                                <span className="flex items-center gap-2"><Package className="h-3.5 w-3.5 text-primary/40" /> {order.items?.length || 0} Professional System{order.items?.length !== 1 ? 's' : ''}</span>
                                <span className="flex items-center gap-2"><UserIcon className="h-3.5 w-3.5 text-primary/40" /> Agent: {order.agentName || "Global Supply Agent"}</span>
                              </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-6">
                          <div className="text-right">
                              <p className="text-[9px] font-black text-foreground/20 uppercase tracking-[0.2em] mb-1">Target Invoice</p>
                              <p className="text-3xl font-black text-secondary tracking-tighter">${Number(order.totalAmount).toFixed(2)}</p>
                          </div>
                          <div className="flex items-center gap-3">
                             <button 
                               onClick={() => handleMessageAgent(order)}
                               className="p-4 bg-surface text-foreground/40 hover:text-primary rounded-2xl border border-border hover:border-primary/20 transition-all shadow-soft"
                               title="Message Supply Agent"
                             >
                                <MessageSquare className="h-5 w-5" />
                             </button>
                             <button 
                               onClick={() => setSelectedOrder(order)}
                               className="p-4 bg-white text-foreground/40 hover:text-primary rounded-2xl border border-border hover:border-primary/20 transition-all shadow-soft"
                               title="Download B2B Invoice"
                             >
                                <Download className="h-5 w-5" />
                             </button>
                             <Link href={`/dashboard/orders/${order.id}`} className="fintech-button bg-secondary text-white px-8 py-4 text-xs font-black uppercase tracking-widest shadow-deep hover:bg-secondary-dark transition-all">
                                 Review & Manage
                             </Link>
                             {order.status?.toLowerCase() === 'delivered' && (
                               <button 
                                 onClick={() => {
                                   toast.success("Inventory staged for fast-track procurement");
                                   router.push("/cart");
                                 }}
                                 className="p-4 bg-primary text-white rounded-2xl shadow-soft hover:bg-primary-dark transition-all"
                                 title="Fast-Track Re-order"
                               >
                                  <Zap className="h-5 w-5" />
                               </button>
                             )}
                          </div>
                        </div>
                    </div>

                    {/* Tracking Preview for Shipped Orders */}
                    {order.status?.toLowerCase() === 'shipped' && (
                      <div className="px-10 py-5 bg-surface/50 border-t border-border flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Truck className="h-5 w-5 text-primary" />
                            <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">
                              Global Tracking: <span className="text-secondary">{order.trackingNumber || "Pending Dispatch"}</span>
                            </span>
                          </div>
                          <button className="text-[10px] font-black text-primary flex items-center gap-2 hover:underline uppercase tracking-widest">
                            Live Logistics <ExternalLink className="h-4 w-4" />
                          </button>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Invoice Modal Overlay */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] bg-secondary/80 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-5xl my-auto relative animate-in fade-in slide-in-from-bottom-10 duration-500">
             <Invoice 
               order={selectedOrder} 
               onClose={() => setSelectedOrder(null)} 
             />
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

