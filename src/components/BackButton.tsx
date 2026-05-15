"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  className?: string;
  label?: string;
  fallbackPath?: string;
  variant?: "outline" | "ghost";
}

export default function BackButton({ 
  className, 
  label = "Back", 
  fallbackPath = "/",
  variant = "outline" 
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackPath);
    }
  };

  return (
    <button
      onClick={handleBack}
      className={cn(
        "group flex items-center gap-2 px-4 py-2 rounded-2xl transition-all active:scale-95",
        variant === "outline" ? "border border-border bg-white hover:bg-surface hover:border-primary/30 shadow-soft" : "hover:bg-surface",
        className
      )}
    >
      <ArrowLeft className="h-4 w-4 text-foreground/40 group-hover:text-primary group-hover:-translate-x-1 transition-all" />
      <span className="text-xs font-black uppercase tracking-widest text-foreground/40 group-hover:text-secondary transition-colors">
        {label}
      </span>
    </button>
  );
}
