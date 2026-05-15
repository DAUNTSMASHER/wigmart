"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Lock, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Loader2, 
  Info 
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { signInWithCustomToken } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useAuthStore, type UserRole } from "@/store/useAuthStore";

import Logo from "@/components/Logo";
import BackButton from "@/components/BackButton";

type Role = "BUYER" | "SELLER" | "AGENT";

export default function RegisterPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const [step, setStep] = useState<"DETAILS" | "OTP" | "SUCCESS">("DETAILS");
  const [role, setRole] = useState<Role>("BUYER");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSending(true);
    try {
      const res = await fetch("/api/auth/send-registration-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, role }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Could not send verification email.");
        return;
      }
      setOtp("");
      setStep("OTP");
    } catch {
      setError("Network error. Try again.");
    } finally {
      setIsSending(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsVerifying(true);
    try {
      const res = await fetch("/api/auth/verify-registration-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: otp.replace(/\s/g, ""), password }),
      });
      const data = (await res.json()) as { error?: string; customToken?: string };
      if (!res.ok) {
        setError(data.error ?? "Verification failed.");
        return;
      }
      if (!data.customToken || !auth) {
        setError("Registration succeeded but sign-in failed. Try logging in manually.");
        setStep("SUCCESS");
        return;
      }

      await signInWithCustomToken(auth, data.customToken);
      const uid = auth.currentUser?.uid;
      if (!uid || !db) {
        setStep("SUCCESS");
        return;
      }

      const userDoc = await getDoc(doc(db, "users", uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const r = userData.role as UserRole;
        login({
          id: uid,
          email: auth.currentUser?.email ?? email,
          name: userData.name || name,
          role: r,
        });
        if (r === "ADMIN") router.push("/dashboard/admin");
        else if (r === "SELLER") router.push("/dashboard/seller");
        else if (r === "AGENT") router.push("/dashboard/agent");
        else router.push("/dashboard/orders");
        return;
      }

      setStep("SUCCESS");
    } catch (err) {
      console.error(err);
      setError("Could not complete sign-in. Try logging in with your email and password.");
      setStep("SUCCESS");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface px-4 py-8 sm:py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl"
      >
        <BackButton className="mb-6 mx-auto" />
        <div className="bg-white p-6 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-deep border border-border relative overflow-hidden">
          {/* Progress Indicator */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-surface flex">
            <motion.div 
              className="h-full bg-primary"
              animate={{ width: step === "DETAILS" ? "33%" : step === "OTP" ? "66%" : "100%" }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>

          {/* Header */}
          <div className="text-center mb-8 sm:mb-10">
            <Link href="/" className="inline-block mb-4 sm:mb-6 transition-transform hover:scale-105 active:scale-95">
              <Logo size="lg" />
            </Link>
            <h1 className="text-2xl sm:text-4xl font-black text-secondary tracking-tight mb-2">Join the Network</h1>
            <p className="text-foreground/40 text-[9px] sm:text-xs font-black uppercase tracking-[0.2em]">Verified B2B Hair Supply Standard</p>
          </div>

          <AnimatePresence mode="wait">
            {step === "DETAILS" && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6 sm:space-y-8"
              >
                <div className="bg-surface/50 p-4 sm:p-6 rounded-3xl border border-border/50">
                  <h3 className="text-[10px] font-black text-secondary uppercase tracking-widest mb-4 flex items-center gap-2">
                    <User className="h-4 w-4 text-primary" /> 1. Operational Role
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "BUYER", label: "Professional", desc: "Stylist / Salon" },
                      { id: "SELLER", label: "Manufacturer", desc: "Supplier" },
                      { id: "AGENT", label: "Logistics", desc: "Fulfillment" }
                    ].map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRole(r.id as Role)}
                        className={`rounded-2xl border-2 p-3 sm:p-4 text-left transition-all group ${
                          role === r.id
                            ? "border-primary bg-white shadow-medium ring-4 ring-primary/5"
                            : "border-transparent bg-white/50 text-foreground/40 hover:bg-white hover:border-border"
                        }`}
                      >
                        <p className={`text-[9px] font-black uppercase tracking-widest ${role === r.id ? 'text-primary' : 'text-foreground/30'}`}>{r.label}</p>
                        <p className="text-[10px] font-bold text-secondary mt-1">{r.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-black text-center flex items-center justify-center gap-2 uppercase tracking-widest"
                  >
                    <AlertCircle className="h-4 w-4" /> {error}
                  </motion.div>
                )}

                <form onSubmit={handleSendOtp} className="space-y-5 sm:space-y-6">
                  <div className="space-y-4">
                    <div className="group">
                      <label className="text-[9px] font-black text-foreground/40 uppercase tracking-widest ml-4 mb-2 block">Professional Identity</label>
                      <div className="relative">
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                        <input
                          type="text"
                          required
                          placeholder="Your full legal name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-14 pr-6 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20 font-bold text-sm sm:text-base text-secondary"
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label className="text-[9px] font-black text-foreground/40 uppercase tracking-widest ml-4 mb-2 block">Business Email Node</label>
                      <div className="relative">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                        <input
                          type="email"
                          required
                          placeholder="professional@salon.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-14 pr-6 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20 font-bold text-sm sm:text-base text-secondary"
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label className="text-[9px] font-black text-foreground/40 uppercase tracking-widest ml-4 mb-2 block">Secure Encryption</label>
                      <div className="relative">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                        <input
                          type="password"
                          required
                          minLength={8}
                          placeholder="••••••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-14 pr-6 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-foreground/20 font-bold text-sm sm:text-base text-secondary"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full fintech-button bg-secondary text-white py-5 shadow-medium hover:bg-secondary-dark flex items-center justify-center gap-3 disabled:opacity-60 text-xs sm:text-sm font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-95"
                  >
                    {isSending ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                      <>Verify Professional ID <ArrowRight className="h-4 w-4" /></>
                    )}
                  </button>
                </form>

                <div className="mt-8 pt-8 border-t border-border text-center">
                  <p className="text-[11px] font-bold text-foreground/40 uppercase tracking-widest">
                    Already authenticated?{" "}
                    <Link href="/login" className="text-primary font-black hover:underline underline-offset-4 ml-1">
                      Sign In
                    </Link>
                  </p>
                </div>
              </motion.div>
            )}

            {step === "OTP" && (
              <motion.div
                key="otp"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="space-y-8 sm:space-y-10"
              >
                <div className="text-center">
                  <div className="h-20 w-20 sm:h-24 sm:w-24 bg-primary/5 rounded-[2rem] flex items-center justify-center mx-auto mb-6 sm:mb-8 relative group">
                    <div className="absolute inset-0 bg-primary/10 rounded-[2rem] animate-pulse group-hover:scale-110 transition-transform" />
                    <ShieldCheck className="h-8 w-8 sm:h-10 sm:w-10 text-primary relative z-10" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-secondary tracking-tight uppercase">B2B Security Check</h2>
                  <p className="text-foreground/50 mt-4 text-[10px] sm:text-sm font-bold leading-relaxed px-6 sm:px-12 uppercase tracking-widest">
                    Enter the code dispatched to <br/>
                    <span className="text-primary mt-2 inline-block font-black tracking-normal lowercase">{email}</span>
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-8 sm:space-y-10">
                  <div className="relative">
                    <div className="flex justify-center">
                       <input
                        type="text"
                        inputMode="numeric"
                        pattern="\d{6}"
                        maxLength={6}
                        required
                        autoFocus
                        placeholder="••••••"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                        className="w-full max-w-[240px] sm:max-w-[280px] bg-transparent border-b-4 border-border focus:border-primary py-4 text-center font-black text-4xl sm:text-6xl tracking-[0.3em] outline-none transition-all text-secondary placeholder:text-foreground/10 placeholder:tracking-normal"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <button
                      type="submit"
                      disabled={isVerifying || otp.length !== 6}
                      className="w-full fintech-button bg-primary text-white py-5 shadow-deep hover:bg-primary-dark flex items-center justify-center gap-3 disabled:opacity-50 text-xs sm:text-sm font-black uppercase tracking-[0.2em] transition-all"
                    >
                      {isVerifying ? (
                        <Loader2 className="h-6 w-6 animate-spin" />
                      ) : (
                        "Authorize Identity"
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isSending}
                      onClick={async () => {
                        setError("");
                        setIsSending(true);
                        try {
                          await fetch("/api/auth/send-registration-otp", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ email, name, role }),
                          });
                        } catch {
                          setError("Network error.");
                        } finally {
                          setIsSending(false);
                        }
                      }}
                      className="w-full py-4 text-[9px] font-black text-primary/60 hover:text-primary transition-all uppercase tracking-[0.2em]"
                    >
                      {isSending ? "Dispatching..." : "Resend Security Code"}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === "SUCCESS" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 sm:py-10"
              >
                <div className="h-20 w-20 sm:h-24 sm:w-24 bg-green-500/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 relative">
                   <div className="absolute inset-0 bg-green-500/5 rounded-[2.5rem] animate-ping opacity-20" />
                   <CheckCircle2 className="h-10 w-10 sm:h-14 sm:w-14 text-green-500 relative z-10" />
                </div>
                <h1 className="text-2xl sm:text-4xl font-black text-secondary tracking-tight mb-4">Identity Secured</h1>
                <p className="text-foreground/50 text-sm sm:text-lg font-medium mb-10 leading-relaxed px-6 sm:px-12 uppercase tracking-widest">Entry granted to the global supply chain.</p>
                
                <Link
                  href="/login"
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black shadow-deep hover:bg-primary-dark transition-all flex items-center justify-center gap-3 text-xs sm:text-sm uppercase tracking-[0.2em]"
                >
                  Enter Portal <ArrowRight className="h-5 w-5" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
