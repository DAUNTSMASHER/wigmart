"use client";

import { use, useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  ArrowLeft, 
  Package, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  ShieldCheck, 
  CreditCard,
  Building,
  Loader2,
  AlertCircle,
  History,
  Truck,
  Printer
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { db, startConversation } from "@/lib/firebaseUtils";
import { doc, getDoc, updateDoc, serverTimestamp, arrayUnion } from "firebase/firestore";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function BuyerOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { user } = useAuthStore();
  const router = useRouter();
  const { id } = use(params);
  const [order, setOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [newTargetPrice, setNewTargetPrice] = useState<number>(0);
  const [buyerNote, setBuyerNote] = useState("");

  useEffect(() => {
    async function loadOrder() {
      try {
        const orderRef = doc(db, "orders", id);
        const orderSnap = await getDoc(orderRef);
        if (orderSnap.exists()) {
          const data = orderSnap.data();
          setOrder({ id: orderSnap.id, ...data });
          setNewTargetPrice(data.quotedPrice || data.requestedPrice || data.totalAmount);
        }
      } catch (error) {
        console.error("Failed to load order:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadOrder();
  }, [id]);

  const handleApproveQuote = async () => {
    setIsProcessing(true);
    try {
      const orderRef = doc(db, "orders", id);
      await updateDoc(orderRef, {
        status: "awaiting_payment",
        finalPrice: order.quotedPrice,
        negotiationHistory: arrayUnion({
          type: "buyer_approval",
          price: order.quotedPrice,
          timestamp: new Date(),
          note: "Buyer approved the agent's quote"
        }),
        updatedAt: serverTimestamp()
      });
      toast.success("Quote Approved! You can now proceed to payment.");
      router.refresh();
    } catch (error: any) {
      toast.error("Failed to approve quote");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleModifyQuote = async () => {
    setIsProcessing(true);
    try {
      const orderRef = doc(db, "orders", id);
      await updateDoc(orderRef, {
        status: "inquiry_pending",
        requestedPrice: newTargetPrice,
        negotiationHistory: arrayUnion({
          type: "buyer_counter",
          price: newTargetPrice,
          timestamp: new Date(),
          note: buyerNote || "Buyer proposed new price"
        }),
        updatedAt: serverTimestamp()
      });
      toast.success("Counter-offer sent back to agent");
      router.refresh();
    } catch (error: any) {
      toast.error("Failed to resubmit inquiry");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMessageAgent = async () => {
    if (!user || !order) return;
    try {
      // In a real app, you'd need the agent's ID. For now, we assume a system agent or check if agentId exists on order
      const agentId = order.agentId || "system_agent"; 
      const convId = await startConversation(
        [user.id, agentId],
        [user.name, "Global Supply Agent"]
      );
      router.push(`/dashboard/messages?active=${convId}`);
    } catch (error: any) {
      toast.error("Failed to start conversation");
    }
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!order) return <div className="min-h-screen flex items-center justify-center">Order not found</div>;

  const isNegotiating = order.status === "inquiry_pending" || order.status === "awaiting_buyer_approval";
  const isAwaitingPayment = order.status === "awaiting_payment";

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-10 pb-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <Link 
              href="/dashboard/orders" 
              className="p-3 bg-white border border-border rounded-2xl text-foreground/20 hover:text-primary transition-all shadow-soft"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h3 className="text-3xl font-black text-secondary tracking-tight">Order #{order.id.slice(-6).toUpperCase()}</h3>
              <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] mt-1">
                {order.status.replace(/_/g, ' ')}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.print()}
              className="p-4 bg-white border border-border rounded-2xl text-foreground/40 hover:text-primary transition-all shadow-soft"
              title="Print B2B Invoice"
            >
              <Printer className="h-5 w-5" />
            </button>
            <button 
              onClick={handleMessageAgent}
              className="fintech-button bg-surface text-secondary border border-border px-6 py-3 flex items-center gap-3 text-xs font-black uppercase tracking-widest shadow-soft hover:bg-white"
            >
              <MessageSquare className="h-4 w-4" /> Message Agent
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* Negotiation Phase */}
            {isNegotiating && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-10"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <h4 className="text-xl font-black text-secondary tracking-tight">Price Negotiation</h4>
                </div>

                {order.status === "awaiting_buyer_approval" ? (
                  <div className="space-y-10">
                    <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10 space-y-6">
                       <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black text-primary uppercase tracking-widest">Agent Counter-Offer</span>
                          <span className="text-[9px] font-bold text-primary/40 uppercase tracking-widest">Received recently</span>
                       </div>
                       <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-black text-primary tracking-tighter">${order.quotedPrice?.toFixed(2)}</span>
                          <span className="text-[10px] font-bold text-foreground/20 uppercase tracking-widest">Final Wholesale Quote</span>
                       </div>
                       <p className="text-xs font-medium text-foreground/60 leading-relaxed italic">
                          &quot;{order.negotiationHistory?.findLast((h: any) => h.type === "agent_quote")?.note || "The price has been adjusted based on your quantity and shipping requirements."}&quot;
                       </p>
                    </div>

                    <div className="flex gap-4">
                       <button 
                         onClick={handleApproveQuote}
                         disabled={isProcessing}
                         className="flex-grow fintech-button bg-primary text-white py-5 shadow-deep hover:bg-primary-dark flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.01]"
                       >
                         {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : "Approve & Go to Payment"} <CheckCircle2 className="h-5 w-5" />
                       </button>
                    </div>

                    <div className="pt-10 border-t border-border">
                       <p className="text-[10px] font-black text-foreground/30 uppercase tracking-widest mb-6">Or Resubmit Counter-Offer</p>
                       <div className="space-y-6">
                          <div className="relative">
                             <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xl font-black text-foreground/20">$</span>
                             <input 
                               type="number"
                               value={newTargetPrice}
                               onChange={(e) => setNewTargetPrice(Number(e.target.value))}
                               className="w-full pl-10 pr-6 py-4 bg-surface border border-border rounded-2xl font-black text-secondary focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                             />
                          </div>
                          <button 
                            onClick={handleModifyQuote}
                            disabled={isProcessing}
                            className="w-full fintech-button bg-surface text-secondary border border-border py-4 text-xs font-black uppercase tracking-widest hover:bg-white"
                          >
                            Resubmit Negotiation
                          </button>
                       </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 bg-surface rounded-[2.5rem] border border-border border-dashed flex flex-col items-center justify-center text-center space-y-4">
                     <Clock className="h-10 w-10 text-foreground/10" />
                     <h5 className="text-sm font-black text-secondary uppercase tracking-widest">Awaiting Agent Review</h5>
                     <p className="text-xs font-medium text-foreground/40 max-w-xs leading-relaxed">
                        An agent is currently reviewing your requested price of <span className="font-bold text-secondary">${order.requestedPrice?.toFixed(2)}</span>. You will be notified once they provide a final quote.
                     </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Payment Phase */}
            {isAwaitingPayment && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-10"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h4 className="text-xl font-black text-secondary tracking-tight">Final Invoice Payment</h4>
                </div>

                <div className="p-8 bg-surface rounded-[2.5rem] border border-border flex items-center justify-between">
                   <div>
                      <p className="text-[10px] font-black text-foreground/30 uppercase tracking-widest mb-1">Agreed Amount</p>
                      <p className="text-4xl font-black text-secondary tracking-tighter">${order.finalPrice?.toFixed(2)}</p>
                   </div>
                   <div className="px-5 py-2 bg-green-50 border border-green-100 rounded-xl">
                      <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">Locked Rate</span>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <button className="flex flex-col items-center p-8 bg-white border border-border rounded-[2rem] hover:border-primary transition-all group shadow-soft">
                      <div className="h-12 w-12 rounded-xl bg-surface flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                         <CreditCard className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-black text-secondary uppercase tracking-widest">Secure Card / PipraPay</span>
                   </button>
                   <button className="flex flex-col items-center p-8 bg-white border border-border rounded-[2rem] hover:border-primary transition-all group shadow-soft">
                      <div className="h-12 w-12 rounded-xl bg-surface flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                         <Building className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-black text-secondary uppercase tracking-widest">Direct Bank Transfer</span>
                   </button>
                </div>
              </motion.div>
            )}

            {/* Negotiation History Timeline */}
            <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-8">
               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <History className="h-5 w-5" />
                  </div>
                  <h4 className="text-xl font-black text-secondary tracking-tight">Negotiation History</h4>
               </div>

               <div className="space-y-8 relative">
                  <div className="absolute left-6 top-2 bottom-2 w-px bg-border border-dashed" />
                  {order.negotiationHistory?.map((event: any, i: number) => (
                    <div key={i} className="relative pl-14 group">
                       <div className={cn(
                         "absolute left-[21px] top-1 h-[7px] w-[7px] rounded-full border-2 border-white shadow-soft transition-all group-hover:scale-150 z-10",
                         event.type.includes('quote') || event.type.includes('approval') ? 'bg-primary' : 'bg-foreground/20'
                       )} />
                       <div className="p-6 bg-surface rounded-2xl border border-border space-y-3">
                          <div className="flex items-center justify-between">
                             <p className="text-[10px] font-black text-secondary uppercase tracking-widest">
                                {event.type.replace(/_/g, ' ')}
                             </p>
                             <p className="text-[9px] font-bold text-foreground/20">
                                {event.timestamp?.toDate ? event.timestamp.toDate().toLocaleDateString() : new Date(event.timestamp).toLocaleDateString()}
                             </p>
                          </div>
                          <div className="flex items-baseline gap-2">
                             <span className="text-lg font-black text-secondary">${event.price?.toFixed(2)}</span>
                             <span className="text-[9px] font-bold text-foreground/20 uppercase">Stakeholder Valuation</span>
                          </div>
                          {event.note && (
                            <p className="text-[10px] font-medium text-foreground/50 leading-relaxed italic border-l-2 border-primary/20 pl-4 py-1">
                               &quot;{event.note}&quot;
                            </p>
                          )}
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Logistics Hub (If Shipped) */}
            {order.status === 'shipped' && (
              <div className="bg-secondary p-10 rounded-[3rem] text-white space-y-8 shadow-deep">
                 <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center">
                      <Truck className="h-5 w-5 text-accent" />
                    </div>
                    <h4 className="text-xl font-black tracking-tight">Logistics Hub</h4>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 bg-white/5 rounded-2xl border border-white/10 space-y-4">
                       <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Courier Network</p>
                       <p className="text-2xl font-black uppercase tracking-tighter">{order.courier || "DHL Global"}</p>
                    </div>
                    <div className="p-8 bg-white/5 rounded-2xl border border-white/10 space-y-4">
                       <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Tracking Reference</p>
                       <p className="text-2xl font-black uppercase tracking-tighter text-accent">{order.trackingId || "TPMT-RT-9012"}</p>
                    </div>
                 </div>
                 
                 <button className="w-full py-5 bg-white text-secondary rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-accent hover:text-white transition-all shadow-deep">
                    Track Real-Time Position
                 </button>
              </div>
            )}

            {/* Inventory Items */}
            <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-8">
               <h4 className="text-sm font-black text-secondary uppercase tracking-widest">Invoice Items</h4>
               <div className="space-y-4">
                  {order.items?.map((item: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-surface rounded-2xl border border-border">
                      <div className="flex items-center gap-5">
                          <div className="h-12 w-12 rounded-xl bg-white border border-border flex items-center justify-center">
                            <Package className="h-6 w-6 text-primary/40" />
                          </div>
                          <div>
                            <p className="text-xs font-black text-secondary uppercase tracking-wider">{item.name}</p>
                            <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-widest mt-1">Qty: {item.quantity} • {item.variantId}</p>
                          </div>
                      </div>
                      <span className="text-sm font-black text-secondary">${item.price.toFixed(2)}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-border shadow-soft space-y-8">
               <h4 className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Shipping Profile</h4>
               <div className="space-y-6">
                  <div className="p-6 bg-surface rounded-2xl border border-border border-dashed space-y-4">
                     <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">{order.buyerName}</p>
                     <p className="text-xs font-medium text-foreground/50 leading-relaxed italic">
                        &quot;{order.shippingAddress}, {order.city}, {order.country}&quot;
                     </p>
                  </div>
                  <div className="flex items-center gap-3 px-4">
                     <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                     <span className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">Global Logistics Ready</span>
                  </div>
               </div>
            </div>

            <div className="bg-secondary p-8 rounded-[2.5rem] text-white space-y-4 shadow-deep">
               <div className="flex items-center gap-3 opacity-60">
                  <ShieldCheck className="h-5 w-5" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Escrow Protected</p>
               </div>
               <h2 className="text-xl font-black tracking-tight uppercase">B2B Verified</h2>
               <p className="text-[10px] font-medium opacity-60 leading-relaxed uppercase tracking-wider">
                  Your transaction is protected by Toupee Mart Secure Escrow. Funds are only released upon shipment verification.
               </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
