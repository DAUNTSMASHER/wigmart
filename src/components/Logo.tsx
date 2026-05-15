"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export default function Logo({ className, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "h-10 w-10",
    md: "h-16 w-16",
    lg: "h-24 w-24",
    xl: "h-32 w-32",
    "2xl": "h-40 w-40",
  };

  return (
    <div className={cn(
      "rounded-full bg-white flex items-center justify-center overflow-hidden transition-all hover:scale-105 active:scale-95",
      sizeClasses[size],
      className
    )}>
      <img 
        src="/logo.png" 
        alt="WIG Mart" 
        className="w-full h-full object-cover"
      />
    </div>
  );
}
