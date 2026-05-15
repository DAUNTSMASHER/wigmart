"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, ShieldCheck, KeyRound, CheckCircle2 } from "lucide-react";
import { auth } from "@/lib/firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import Logo from "@/components/Logo";
import BackButton from "@/components/BackButton";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (!auth) throw new Error("Auth not initialized");
      await sendPasswordResetEmail(auth, email);
      setIsSent(true);
    } catch (err: any) {
      console.error("Password reset error:", err);
      let message = "Could not send reset email. Please check the address.";
      if (err.code === "auth/user-not-found") message = "No account found with this email.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <BackButton className="mb-6 mx-auto" fallbackPath="/login" />
        
        <div className="bg-white p-12 rounded-[3.5rem] shadow-deep border border-border">
          {/* Logo Section */}
          <div className="text-center mb-10">
            <Link href="/" className="inline-block mb-8">
              <Logo size="xl" />
            </Link>
          </div>

          {!isSent ? (
            <>
              <div className="text-center mb-10">
                <h1 className="text-3xl font-black text-secondary tracking-tight">Account Recovery</h1>
                <p className="text-foreground/40 text-xs font-bold uppercase tracking-[0.2em] mt-3">Reset your secure credentials</p>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-[11px] font-black uppercase tracking-widest text-center"
                >
                  {error}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="group">
                  <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4 mb-2 block">Professional Email</label>
                  <div className="relative">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full pl-14 pr-6 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-bold text-secondary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full fintech-button bg-secondary text-white py-5 shadow-medium hover:bg-secondary-dark flex items-center justify-center gap-3 disabled:opacity-70 text-base font-black transition-all hover:scale-[1.02]"
                >
                  {isLoading ? (
                    <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Send Recovery Link</>
                  )}
                </button>
              </form>
            </>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6"
            >
              <div className="h-24 w-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-10 relative">
                <div className="absolute inset-0 bg-accent/10 rounded-full animate-ping opacity-20" />
                <CheckCircle2 className="h-12 w-12 text-accent relative z-10" />
              </div>
              
              <h1 className="text-4xl font-black text-secondary tracking-tighter mb-4">Check Your Inbox</h1>
              <p className="text-foreground/40 font-bold text-xs uppercase tracking-[0.2em] mb-10 leading-relaxed">
                Recovery instructions sent to <br />
                <span className="text-secondary mt-2 block lowercase font-black text-sm tracking-normal">{email}</span>
              </p>
              
              <Link
                href="/login"
                className="w-full fintech-button bg-primary text-white py-5 shadow-medium hover:bg-primary-dark flex items-center justify-center gap-3 text-base font-black transition-all hover:scale-[1.02]"
              >
                Back to Login
              </Link>

              <button 
                onClick={() => setIsSent(false)}
                className="mt-8 text-[10px] font-black text-foreground/30 uppercase tracking-[0.3em] hover:text-primary transition-colors"
              >
                Try another email
              </button>
            </motion.div>
          )}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 text-foreground/30">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">End-to-End Secure Recovery</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
