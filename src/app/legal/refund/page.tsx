export default function RefundPolicy() {
  return (
    <div className="prose prose-slate max-w-none">
      <h1 className="text-4xl font-black text-secondary tracking-tight mb-8">Refund Policy</h1>
      <p className="text-foreground/50 font-medium mb-12 italic text-sm">Last Updated: May 15, 2024</p>
      
      <div className="space-y-16">
        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">01</span>
            Hygienic Return Protocol
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            Due to the hygienic nature of professional hair systems, returns are strictly managed. Eligible systems must be in their original, unaltered state (un-cut, un-dyed, and with original base tags intact) and initiated within 7 days of delivery.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">02</span>
            Artisan Quality Assurance
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            If a system is identified with manufacturing anomalies, it will undergo a technical audit by our master artisans. Verified quality issues are eligible for expedited replacement or credit at the platform's professional discretion.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-4">
            <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-xs font-black">03</span>
            Restocking & Re-Sterilization
          </h2>
          <p className="text-foreground/70 leading-relaxed text-lg">
            Authorized non-defect returns incur a 15% professional restocking fee. This covers the comprehensive sterilization and re-packaging process required to maintain our global health and safety standards.
          </p>
        </section>

        <div className="flex flex-col md:flex-row items-center gap-8 p-10 bg-primary/5 rounded-[2.5rem] border border-primary/10">
           <div className="h-16 w-16 rounded-3xl bg-primary flex items-center justify-center text-white shadow-soft shrink-0">
              <span className="font-black text-2xl">!</span>
           </div>
           <div>
             <p className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-2">Exclusion Notice</p>
             <p className="text-xs font-bold text-primary/60 leading-relaxed uppercase tracking-widest">
               Custom bespoke hair systems and clearance inventory items are non-refundable and final sale.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
}
