"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Eye, EyeOff, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { auth } from "@/lib/firebase";
import { confirmPasswordReset, verifyPasswordResetCode } from "firebase/auth";
import Logo from "@/components/Logo";
import BackButton from "@/components/BackButton";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const oobCode = searchParams.get("oobCode");
  
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    if (!oobCode) {
      setError("Invalid or expired reset link.");
      setIsValidating(false);
      return;
    }

    // Verify the code and get the user's email
    verifyPasswordResetCode(auth, oobCode)
      .then((userEmail) => {
        setEmail(userEmail);
        setIsValidating(false);
      })
      .catch((err) => {
        console.error("Verification error:", err);
        setError("This reset link has expired or has already been used.");
        setIsValidating(false);
      });
  }, [oobCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await confirmPasswordReset(auth, oobCode!, newPassword);
      setIsSuccess(true);
    } catch (err: any) {
      console.error("Reset error:", err);
      setError("Failed to reset password. The link may have expired.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isValidating) {
    return (
      <div className="text-center py-20">
        <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-6" />
        <p className="text-xs font-black text-foreground/20 uppercase tracking-[0.3em]">Verifying Security Code...</p>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-6"
      >
        <div className="h-24 w-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-10 relative">
          <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20" />
          <CheckCircle2 className="h-12 w-12 text-green-500 relative z-10" />
        </div>
        
        <h1 className="text-4xl font-black text-secondary tracking-tighter mb-4">Security Updated</h1>
        <p className="text-foreground/40 font-bold text-xs uppercase tracking-[0.2em] mb-10 leading-relaxed">
          Your password has been successfully reset. <br />
          You can now access your portal.
        </p>
        
        <Link
          href="/login"
          className="w-full fintech-button bg-primary text-white py-5 shadow-medium hover:bg-primary-dark flex items-center justify-center gap-3 text-base font-black transition-all hover:scale-[1.02]"
        >
          Proceed to Sign In <ArrowRight className="h-5 w-5" />
        </Link>
      </motion.div>
    );
  }

  if (error && !email) {
    return (
      <div className="text-center py-10">
        <div className="h-16 w-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="h-8 w-8 text-red-500" />
        </div>
        <h1 className="text-2xl font-black text-secondary tracking-tight mb-4">Link Invalid</h1>
        <p className="text-foreground/50 text-sm font-medium mb-10 px-6">{error}</p>
        <Link
          href="/forgot-password"
          className="text-sm font-bold text-primary hover:underline"
        >
          Request a new link
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="text-center mb-10">
        <h1 className="text-3xl font-black text-secondary tracking-tight">Set New Password</h1>
        <p className="text-foreground/40 text-xs font-bold uppercase tracking-[0.2em] mt-3">Recovery for {email}</p>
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
          <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4 mb-2 block">New Password</label>
          <div className="relative">
            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-14 pr-14 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-bold text-secondary"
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

        <div className="group">
          <label className="text-[10px] font-black text-foreground/40 uppercase tracking-widest ml-4 mb-2 block">Confirm Password</label>
          <div className="relative">
            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-14 pr-14 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-bold text-secondary"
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
            <>Save New Credentials</>
          )}
        </button>
      </form>
    </>
  );
}

export default function ResetPasswordPage() {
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

          <Suspense fallback={
            <div className="text-center py-20">
              <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-6" />
            </div>
          }>
            <ResetPasswordForm />
          </Suspense>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 text-foreground/30">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Secure Data Encryption Active</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
