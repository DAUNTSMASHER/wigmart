"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowLeft } from "lucide-react";
import { useAuthStore, UserRole } from "@/store/useAuthStore";
import { auth, db } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import Logo from "@/components/Logo";
import BackButton from "@/components/BackButton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (!user.emailVerified) {
        setError("Please verify your email before logging in. Check your inbox for the verification link.");
        setIsLoading(false);
        return;
      }

      const userDoc = await getDoc(doc(db, "users", user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const role = userData.role as UserRole;

        login({
          id: user.uid,
          email: user.email!,
          name: userData.name || user.displayName || "User",
          role: role,
        });

        let target = "/dashboard/orders";
        if (role === "ADMIN") target = "/dashboard/admin";
        else if (role === "SELLER") target = "/dashboard/seller";
        else if (role === "AGENT") target = "/dashboard/agent";
        
        router.push(target);
        setTimeout(() => setIsLoading(false), 2000);
      } else {
        setError("User profile not found in system. Please contact support.");
        setIsLoading(false);
      }
    } catch (err: any) {
      console.error("Login error:", err);
      let message = "Invalid credentials. Please try again.";
      if (err.code === "auth/user-not-found") message = "No account found with this email.";
      if (err.code === "auth/wrong-password") message = "Incorrect password.";
      if (err.code === "auth/network-request-failed") message = "Network error. Check your connection.";
      if (err.code === "auth/too-many-requests") message = "Too many failed attempts. Please try again later.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface px-4 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <BackButton className="mb-6 mx-auto" />
        <div className="bg-white p-6 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-deep border border-border">
          {/* Logo Section */}
          <div className="text-center mb-8 sm:mb-10">
            <Link href="/" className="inline-block mb-6 sm:mb-8 transition-transform hover:scale-105 active:scale-95">
              <Logo size="lg" />
            </Link>
            <h1 className="text-2xl sm:text-3xl font-black text-secondary tracking-tight uppercase">Portal Access</h1>
            <p className="text-foreground/40 text-[9px] sm:text-xs font-black uppercase tracking-[0.2em] mt-2">Secure B2B Hair Professional Network</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-[10px] font-black uppercase tracking-widest text-center"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="group">
              <label className="text-[9px] font-black text-foreground/40 uppercase tracking-widest ml-4 mb-2 block">Professional Identity</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@business.com"
                  className="w-full pl-14 pr-6 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-bold text-sm sm:text-base text-secondary"
                />
              </div>
            </div>

            <div className="group">
              <div className="flex justify-between items-center px-4 mb-2">
                <label className="text-[9px] font-black text-foreground/40 uppercase tracking-widest block">Secure Encryption</label>
                <Link href="/forgot-password" size="sm" className="text-[9px] text-primary hover:underline font-black uppercase tracking-[0.2em] transition-all">
                  Recovery
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-14 pr-14 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-bold text-sm sm:text-base text-secondary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-foreground/20 hover:text-secondary transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full fintech-button bg-secondary text-white py-5 shadow-medium hover:bg-secondary-dark flex items-center justify-center gap-3 disabled:opacity-70 text-xs sm:text-sm font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-95"
            >
              {isLoading ? (
                <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Enter Professional Node <ArrowRight className="h-5 w-5" /></>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-border text-center">
            <p className="text-[11px] font-bold text-foreground/40 uppercase tracking-widest">
              Unregistered User?{" "}
              <Link href="/register" className="text-primary font-black hover:underline underline-offset-4 ml-1">
                Create Network ID
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 text-foreground/30">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Bank-Grade Secure Authentication</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
