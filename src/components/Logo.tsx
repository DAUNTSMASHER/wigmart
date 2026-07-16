"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export default function Logo({ className, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    xl: "h-20 w-20",
    "2xl": "h-28 w-28",
  };

  return (
    <div className={cn(
      "rounded-xl bg-white flex items-center justify-center overflow-hidden transition-all hover:scale-105 active:scale-95 border border-border shadow-soft shrink-0",
      sizeClasses[size],
      className
    )}>
      <img 
        src="/logo.png" 
        alt="Toupee Mart" 
        className="w-full h-full object-cover"
      />
    </div>
  );
}
