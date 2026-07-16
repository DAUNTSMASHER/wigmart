"use client";

import { ShieldCheck, Printer, Download, Mail, Loader2 } from "lucide-react";
import Logo from "./Logo";
import { useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface InvoiceProps {
  order: any;
  onClose?: () => void;
}

export default function Invoice({ order, onClose }: InvoiceProps) {
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    if (!invoiceRef.current) return;
    setIsDownloading(true);
    
    try {
      const element = invoiceRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`ToupeeMart_Invoice_${order.id.slice(-8).toUpperCase()}.pdf`);
    } catch (error) {
      console.error("PDF Generation failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div 
      ref={invoiceRef}
      className="bg-white min-h-screen p-8 sm:p-12 font-sans text-secondary max-w-4xl mx-auto shadow-2xl rounded-[2rem] border border-border print:shadow-none print:border-none print:p-0 print:max-w-none print:mx-0 print:rounded-none animate-in fade-in zoom-in duration-300"
    >
      {/* Action Bar (Hidden on Print) */}
      <div className="flex items-center justify-between mb-12 print:hidden">
        <div className="flex items-center gap-4">
           <ShieldCheck className="h-6 w-6 text-primary" />
           <span className="text-sm font-black uppercase tracking-widest text-primary">Secured Procurement Node</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handlePrint} className="p-3 bg-surface border border-border rounded-xl hover:text-primary transition-all shadow-soft group">
            <Printer className="h-5 w-5" />
          </button>
          <button 
            onClick={handleDownload} 
            disabled={isDownloading}
            className="p-3 bg-surface border border-border rounded-xl hover:text-primary transition-all shadow-soft disabled:opacity-50"
          >
            {isDownloading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
          </button>
          <button onClick={onClose} className="px-6 py-3 bg-secondary text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-deep hover:bg-secondary-dark transition-all ml-4">
            Close Document
          </button>
        </div>
      </div>

      {/* Header Section (Z-Pattern) */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-12 mb-16 border-b border-border pb-12">
        <div className="space-y-6">
          <Logo size="md" />
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 leading-relaxed">
            Global B2B Marketplace Node<br />
            112 Industrial Ave, Suite 402<br />
            New York, NY 10013, USA<br />
            node@toupeemart.com
          </div>
        </div>

        <div className="text-right space-y-4">
          <h1 className="text-5xl font-black text-secondary tracking-tighter uppercase italic">Invoice</h1>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em]">Transaction Registry</p>
            <p className="text-xl font-black text-secondary uppercase">#{order.id.slice(-8).toUpperCase()}</p>
          </div>
          <div className="flex justify-end gap-10">
            <div>
               <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Issue Date</p>
               <p className="text-xs font-black text-secondary">{new Date(order.createdAt?.seconds * 1000).toLocaleDateString()}</p>
            </div>
            <div>
               <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Due Date</p>
               <p className="text-xs font-black text-secondary">{new Date(order.createdAt?.seconds * 1000 + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Address Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16 px-4">
        <div className="space-y-4 border-l-4 border-primary pl-8">
           <h4 className="text-[10px] font-black text-primary uppercase tracking-widest">Recipient Identity</h4>
           <div className="space-y-1">
              <p className="text-lg font-black text-secondary">{order.buyerName}</p>
              <p className="text-xs font-medium text-foreground/50 leading-relaxed max-w-xs">{order.shippingAddress}, {order.city}</p>
              <p className="text-xs font-black text-secondary uppercase tracking-wider">{order.country} • {order.phone}</p>
           </div>
        </div>

        <div className="space-y-4 border-l-4 border-accent pl-8">
           <h4 className="text-[10px] font-black text-accent uppercase tracking-widest">Global Logistics Node</h4>
           <div className="space-y-1">
              <p className="text-lg font-black text-secondary">{order.agentName || "Global Supply Agent"}</p>
              <p className="text-xs font-medium text-foreground/50 italic leading-relaxed">Assigned Verification Hub 01</p>
              <p className="text-xs font-black text-secondary uppercase tracking-wider">Node: {order.agentId?.slice(0, 8).toUpperCase() || "SYS"}</p>
           </div>
        </div>
      </div>

      {/* Line Items Table */}
      <div className="mb-16 overflow-hidden rounded-3xl border border-border shadow-soft">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface border-b border-border">
              <th className="px-8 py-6 text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">Professional Item</th>
              <th className="px-8 py-6 text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] text-center">Qty</th>
              <th className="px-8 py-6 text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] text-right">Unit Rate</th>
              <th className="px-8 py-6 text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] text-right">Line Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {order.items?.map((item: any, i: number) => (
              <tr key={i} className="group hover:bg-surface/50 transition-colors">
                <td className="px-8 py-8">
                  <p className="text-sm font-black text-secondary uppercase tracking-tight mb-1">{item.name}</p>
                  <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-widest">B2B ID: {item.variantId}</p>
                </td>
                <td className="px-8 py-8 text-center text-sm font-black text-secondary">
                  {item.quantity}
                </td>
                <td className="px-8 py-8 text-right text-sm font-black text-secondary">
                  ${Number(item.price).toFixed(2)}
                </td>
                <td className="px-8 py-8 text-right text-sm font-black text-primary">
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Section */}
      <div className="flex flex-col items-end gap-6 mb-16 pr-8">
         <div className="w-full sm:w-80 space-y-4">
            <div className="flex justify-between items-center text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">
               <span>Subtotal Registry</span>
               <span className="text-secondary">${Number(order.totalAmount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">
               <span>Logistics Fee (B2B)</span>
               <span className="text-accent">FREE</span>
            </div>
            <div className="h-[1px] bg-border w-full" />
            <div className="flex justify-between items-end pt-2">
               <div className="text-left">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Final Settlement</p>
                  <p className="text-[8px] font-medium text-foreground/30 italic">All values in USD</p>
               </div>
               <span className="text-5xl font-black text-secondary tracking-tighter">${Number(order.totalAmount).toFixed(2)}</span>
            </div>
         </div>
      </div>

      {/* Payment & Terms Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-border pt-12 text-[9px] font-black uppercase tracking-widest leading-loose">
        <div className="space-y-4">
          <p className="text-primary tracking-[0.2em]">Payment Directives</p>
          <div className="text-foreground/40 normal-case font-medium text-xs space-y-1">
             <p>Accepted Methods: Stripe, Direct Bank Transfer, PayPal V6</p>
             <p>Reference: {order.id.slice(-8).toUpperCase()}</p>
             <p>Note: Please include the transaction ID in the payment reference field.</p>
          </div>
        </div>
        <div className="space-y-4 text-right md:text-left">
          <p className="text-secondary tracking-[0.2em]">Legal Framework</p>
          <p className="text-foreground/30 normal-case font-medium text-xs leading-relaxed italic">
            This procurement document is governed by the Toupee Mart Global Terms of Service.
            Cryptographic verification hash available via node explorer.
          </p>
          <div className="pt-2 border-t border-border/20 flex justify-between items-center text-[8px] text-foreground/40 font-mono">
            <span>HASH: {order.trackingId ? `SHA256-${order.trackingId}` : "PENDING-CONFIRMATION"}</span>
            <p className="text-[8px] font-black uppercase tracking-[0.5em]">Toupee Mart Central Registry Verified</p>
          </div>
        </div>
      </div>

      {/* Verified Seal */}
      <div className="mt-20 flex flex-col items-center gap-4 opacity-10 grayscale select-none pointer-events-none">
         <ShieldCheck className="h-16 w-16" />
         <p className="text-[8px] font-black uppercase tracking-[0.5em]">Toupee Mart Central Registry Verified</p>
      </div>

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }
          @page {
            margin: 2cm;
          }
        }
      `}</style>
    </div>
  );
}
