import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="prose prose-slate max-w-none">
      <h1 className="text-4xl font-black text-secondary tracking-tight mb-8">Privacy Policy</h1>
      <p className="text-foreground/50 font-medium mb-12 italic text-sm">Last Updated: May 15, 2024</p>
      
      <div className="space-y-16">
        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">01</span>
            Data Integrity & Collection
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            Toupee Mart operates on a strict "Professional-Only" basis. We collect business identity data, including tax IDs and professional hair industry certifications, to ensure the integrity of our wholesale pricing model.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">02</span>
            Payment Processing & Escrow
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            Financial transactions are secured through high-grade encryption and processed via <strong>PipraPay</strong> and <strong>Stripe</strong>. We utilize an escrow-inspired fulfillment model where funds are secured until shipment verification is confirmed by our authorized logistics agents.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">03</span>
            B2B Information Sharing
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            Your business data is only shared with verified sellers and logistics partners strictly for order fulfillment. Toupee Mart does not monetize professional user data through third-party advertising networks.
          </p>
        </section>

        <div className="p-10 bg-surface rounded-[2.5rem] border border-border flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-sm font-black text-secondary mb-1 uppercase tracking-widest">Global Compliance</p>
            <p className="text-xs text-foreground/40 font-medium">Direct inquiries to: <span className="text-primary">legal@toupeemart.com</span></p>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-white border border-border flex items-center justify-center shadow-soft">
             <ShieldCheck className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
