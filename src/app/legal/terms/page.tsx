export default function TermsOfService() {
  return (
    <div className="prose prose-slate max-w-none">
      <h1 className="text-4xl font-black text-secondary tracking-tight mb-8">Terms of Service</h1>
      <p className="text-foreground/50 font-medium mb-12 italic text-sm">Last Updated: May 15, 2024</p>
      
      <div className="space-y-16">
        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">01</span>
            Professional Eligibility
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            Toupee Mart is an exclusive B2B marketplace. Access is restricted to licensed hair professionals, salon owners, and authorized wholesalers. By utilizing this platform, you affirm that you are a verified professional in the hair industry.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">02</span>
            Wholesale Price Confidentiality
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            Wholesale rates displayed upon authentication are strictly confidential. Unauthorized disclosure of pricing, inventory availability, or master artisan details to third parties or non-members is a violation of our membership agreement.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">03</span>
            Order Fulfillment & Logistics
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            Standard delivery is facilitated by verified global carriers (DHL, FedEx). International orders are subject to regional customs protocols; Toupee Mart provides all necessary B2B documentation but is not liable for sovereign customs delays.
          </p>
        </section>

        <div className="p-12 border-4 border-dashed border-border rounded-[3rem] text-center">
          <p className="text-lg font-black text-foreground/20 italic uppercase tracking-widest leading-relaxed">
            Membership signifies binding acceptance of these professional marketplace standards.
          </p>
        </div>
      </div>
    </div>
  );
}
