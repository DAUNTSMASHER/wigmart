"use client";

import { use, useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  ArrowLeft, 
  Package, 
  Truck, 
  MapPin, 
  User, 
  ClipboardCheck,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  DollarSign,
  Send,
  MessageSquare,
  ShieldCheck,
  Clock
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { shipOrder, db, startConversation } from "@/lib/firebaseUtils";
import { doc, getDoc, updateDoc, serverTimestamp, arrayUnion } from "firebase/firestore";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MOCK_PRODUCTS } from "@/data/mockData";

export default function AgentOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { user: agent } = useAuthStore();
  const router = useRouter();
  const { id } = use(params);
  const [order, setOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [courier, setCourier] = useState("");
  const [tracking, setTracking] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isShipped, setIsShipped] = useState(false);
  const [quotedPrice, setQuotedPrice] = useState<number>(0);
  const [agentNote, setAgentNote] = useState("");

  useEffect(() => {
    async function loadOrder() {
      try {
        const orderRef = doc(db, "orders", id);
        const orderSnap = await getDoc(orderRef);
        if (orderSnap.exists()) {
          const data = orderSnap.data();
          setOrder({ id: orderSnap.id, ...data });
          setQuotedPrice(data.requestedPrice || data.totalAmount);
        }
      } catch (error) {
        console.error("Failed to load order:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadOrder();
  }, [id]);

  const handleUpdateQuote = async () => {
    setIsProcessing(true);
    try {
      const orderRef = doc(db, "orders", id);
      await updateDoc(orderRef, {
        status: "awaiting_buyer_approval",
        quotedPrice: quotedPrice,
        negotiationHistory: arrayUnion({
          type: "agent_quote",
          price: quotedPrice,
          timestamp: new Date(),
          note: agentNote || "Agent provided counter-offer"
        }),
        updatedAt: serverTimestamp()
      });
      toast.success("Counter-offer sent to buyer");
      router.refresh();
    } catch (error: any) {
      toast.error("Failed to update quote: " + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMessageBuyer = async () => {
    if (!order || !agent) return;
    try {
      const convId = await startConversation(
        [agent.id, order.buyerId],
        [agent.name, order.buyerName]
      );
      router.push(`/dashboard/messages?active=${convId}`);
    } catch (error: any) {
      toast.error("Failed to start conversation");
    }
  };

  const handleShipOrder = async () => {
    setIsProcessing(true);
    try {
      await shipOrder(id, tracking);
      setIsShipped(true);
    } catch (error) {
      console.error("Shipment failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!order) return <div className="min-h-screen flex items-center justify-center text-foreground/40 font-black uppercase tracking-widest">Order Not Found</div>;

  const isInquiry = order.status === "inquiry_pending" || order.status === "awaiting_buyer_approval";

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6 pb-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <Link 
              href="/dashboard/agent" 
              className="p-3 bg-white border border-border rounded-2xl text-foreground/20 hover:text-primary transition-all shadow-soft"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h3 className="text-3xl font-black text-secondary tracking-tight">Order #{order.id.slice(-6).toUpperCase()}</h3>
              <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] mt-1">
                {isInquiry ? "Active Negotiation Phase" : "Logistics & Fulfillment Phase"}
              </p>
            </div>
          </div>
          
          <button 
            onClick={handleMessageBuyer}
            className="fintech-button bg-surface text-secondary border border-border px-6 py-3 flex items-center gap-3 text-xs font-black uppercase tracking-widest shadow-soft hover:bg-white"
          >
            <MessageSquare className="h-4 w-4" /> Message Buyer
          </button>
        </div>

        {isInquiry ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <div className="lg:col-span-2 space-y-6">
                {/* Negotiation Control */}
                <div className="bg-white p-8 rounded-[2rem] border border-border shadow-deep space-y-8">
                   <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <DollarSign className="h-5 w-5" />
                      </div>
                      <h4 className="text-xl font-black text-secondary tracking-tight">Quote Adjustment</h4>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-8 bg-surface rounded-[2rem] border border-border space-y-3">
                         <span className="text-[9px] font-black text-foreground/30 uppercase tracking-widest">Buyer Request</span>
                         <p className="text-3xl font-black text-secondary tracking-tighter">${(order.requestedPrice || 0).toFixed(2)}</p>
                         <p className="text-[10px] font-medium text-foreground/40 italic">Submitted by {order.buyerName}</p>
                      </div>
                      
                      <div className="p-8 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                         <span className="text-[9px] font-black text-primary uppercase tracking-widest">Agent Counter-Offer</span>
                         <div className="relative">
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl font-black text-primary">$</span>
                            <input 
                              type="number"
                              value={quotedPrice}
                              onChange={(e) => setQuotedPrice(Number(e.target.value))}
                              className="w-full pl-8 bg-transparent border-none text-3xl font-black text-primary tracking-tighter outline-none"
                            />
                         </div>
                      </div>
                   </div>

                   <div className="space-y-3">
                      <div className="flex items-center justify-between ml-4">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Internal Negotiation Note</label>
                        {order.items?.some((item: any) => {
                          const product = MOCK_PRODUCTS.find(p => p.id === item.productId);
                          const variant = product?.variants?.find((v: any) => v.id === item.variantId);
                          return (variant?.stock || 0) < item.quantity;
                        }) && (
                          <div className="flex items-center gap-2 text-orange-500 animate-pulse">
                            <AlertTriangle className="h-3 w-3" />
                            <span className="text-[9px] font-black uppercase tracking-widest">Stock Conflict Detected</span>
                          </div>
                        )}
                      </div>
                      <textarea 
                        value={agentNote}
                        onChange={(e) => setAgentNote(e.target.value)}
                        placeholder="Explain price changes or logistics constraints..."
                        className="w-full px-8 py-6 bg-surface border border-border rounded-[2rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all h-32 resize-none"
                      />
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                      <div className="space-y-3">
                         <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Est. Logistics Time (Days)</label>
                         <div className="relative">
                            <Clock className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                            <input 
                              type="number"
                              placeholder="EX: 3-5"
                              className="w-full pl-14 pr-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                            />
                         </div>
                      </div>
                      <div className="p-6 bg-accent/5 rounded-[1.5rem] border border-accent/10 flex items-center justify-between">
                         <div>
                            <p className="text-[9px] font-black text-accent uppercase tracking-widest mb-1">Bulk Advisory</p>
                            <p className="text-[10px] font-medium text-secondary/60 italic leading-tight">
                               {order.items?.reduce((acc: number, i: any) => acc + i.quantity, 0) > 10 
                                 ? "Volume qualifies for special air-freight rates."
                                 : "Standard B2B shipment rates apply."}
                            </p>
                         </div>
                         <ShieldCheck className="h-6 w-6 text-accent opacity-20" />
                      </div>
                   </div>

                   <button 
                     onClick={handleUpdateQuote}
                     disabled={isProcessing}
                     className="w-full fintech-button bg-primary text-white py-5 shadow-deep hover:bg-primary-dark flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.01]"
                   >
                     {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : "Dispatch Counter-Offer"} <Send className="h-5 w-5" />
                   </button>
                </div>

                {/* Items Summary */}
                <div className="bg-white p-8 rounded-[2rem] border border-border shadow-deep space-y-6">
                   <h4 className="text-sm font-black text-secondary uppercase tracking-widest">Inquiry Inventory (Verified B2B Matrix)</h4>
                   <div className="space-y-4">
                      {order.items?.map((item: any, i: number) => {
                        const productData = MOCK_PRODUCTS.find(p => p.id === item.productId);
                        return (
                          <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-surface rounded-2xl border border-border gap-4">
                            <div className="flex items-center gap-5">
                                <div className="h-12 w-12 rounded-xl bg-white border border-border flex items-center justify-center">
                                  <Package className="h-6 w-6 text-primary/40" />
                                </div>
                                <div>
                                  <p className="text-xs font-black text-secondary uppercase tracking-wider">{item.name}</p>
                                  <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-widest mt-1">Variant ID: {item.variantId} • Qty: {item.quantity}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-10">
                               <div className="text-right">
                                  <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1">Agent Base</p>
                                  <p className="text-sm font-black text-primary">${productData?.agentMinPrice?.toFixed(2) || 'N/A'}</p>
                               </div>
                               <div className="text-right">
                                  <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1">Listing Rate</p>
                                  <p className="text-sm font-black text-secondary">${(item.price || 0).toFixed(2)}</p>
                               </div>
                            </div>
                          </div>
                        );
                      })}
                   </div>
                </div>
             </div>

             <div className="space-y-8">
                <div className="bg-white p-8 rounded-[2.5rem] border border-border shadow-soft space-y-6">
                   <h4 className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Destination Profile</h4>
                   <div className="space-y-6">
                      <div className="flex items-start gap-4">
                         <div className="h-10 w-10 bg-surface rounded-full flex items-center justify-center text-primary border border-border shadow-inner">
                            <User className="h-4 w-4" />
                         </div>
                         <div>
                            <p className="text-xs font-black text-secondary uppercase tracking-wider">{order.buyerName}</p>
                            <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-widest mt-0.5">{order.city}, {order.country}</p>
                         </div>
                      </div>
                      <div className="p-5 bg-surface rounded-2xl border border-border border-dashed">
                         <p className="text-[11px] font-medium text-foreground/50 leading-relaxed italic">
                            &quot;{order.shippingAddress}&quot;
                         </p>
                      </div>
                   </div>
                </div>

                <div className="bg-secondary p-8 rounded-[2.5rem] text-white space-y-4 shadow-deep">
                   <div className="flex items-center gap-3 opacity-60">
                      <ShieldCheck className="h-5 w-5" />
                      <p className="text-[10px] font-black uppercase tracking-widest">Status Oversight</p>
                   </div>
                   <h2 className="text-xl font-black tracking-tight uppercase">{(order.status || 'unknown').replace(/_/g, ' ')}</h2>
                   <p className="text-[10px] font-medium opacity-60 leading-relaxed uppercase tracking-wider">
                      Negotiation is logged in the B2B ledger. Final payment is locked until mutual confirmation.
                   </p>
                </div>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-10">
               {/* Shipment Interface */}
               <div className="bg-white p-10 rounded-[3rem] border border-border shadow-deep space-y-10">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Truck className="h-5 w-5" />
                    </div>
                    <h4 className="text-xl font-black text-secondary tracking-tight">Fulfillment Console</h4>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Courier Network</label>
                        <select 
                          value={courier}
                          onChange={(e) => setCourier(e.target.value)}
                          className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                        >
                           <option value="">Select Service</option>
                           <option value="dhl">DHL Priority</option>
                           <option value="fedex">FedEx Global</option>
                           <option value="ups">UPS Express</option>
                        </select>
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4">Tracking ID</label>
                        <input
                          type="text"
                          value={tracking}
                          onChange={(e) => setTracking(e.target.value)}
                          placeholder="EX: DHL9402941"
                          className="w-full px-6 py-4 bg-surface border border-border rounded-[1.5rem] font-bold text-secondary focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                        />
                     </div>
                  </div>

                  <button 
                    onClick={handleShipOrder}
                    disabled={!courier || !tracking || isProcessing}
                    className="w-full fintech-button bg-primary text-white py-5 shadow-deep hover:bg-primary-dark flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.01]"
                  >
                     {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : "Authorize Shipment & Sync Stock"} <ClipboardCheck className="h-5 w-5" />
                  </button>
               </div>
            </div>

            <div className="space-y-10">
               <div className="bg-white p-8 rounded-[2.5rem] border border-border shadow-soft space-y-6">
                  <h4 className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Inventory Deduction</h4>
                  <div className="p-6 bg-surface rounded-2xl border border-border border-dashed space-y-4">
                     <div className="flex items-center gap-3">
                        <Package className="h-5 w-5 text-primary" />
                        <span className="text-[10px] font-black text-secondary uppercase">Stock Verification</span>
                     </div>
                     <p className="text-[10px] font-medium text-foreground/40 leading-relaxed italic">
                        Confirming shipment will automatically deduct units from the central distribution center.
                     </p>
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
