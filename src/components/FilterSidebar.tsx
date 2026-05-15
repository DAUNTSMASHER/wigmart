"use client";

import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface FilterSectionProps {
  title: string;
  options: string[];
  selectedOptions: string[];
  toggleOption: (option: string) => void;
}

function FilterSection({ title, options, selectedOptions, toggleOption }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-border py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-sm font-bold text-secondary mb-4"
      >
        {title}
        <ChevronDown className={cn("h-4 w-4 transition-transform", !isOpen && "-rotate-90")} />
      </button>
      
      {isOpen && (
        <div className="space-y-3">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => toggleOption(option)}
              className="flex w-full items-center gap-3 group"
            >
              <div className={cn(
                "h-5 w-5 rounded border flex items-center justify-center transition-all",
                selectedOptions.includes(option) 
                  ? "bg-primary border-primary" 
                  : "bg-white border-border group-hover:border-primary/50"
              )}>
                {selectedOptions.includes(option) && <Check className="h-3 w-3 text-white" />}
              </div>
              <span className={cn(
                "text-sm transition-colors",
                selectedOptions.includes(option) ? "text-secondary font-medium" : "text-foreground/60 group-hover:text-secondary"
              )}>
                {option}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type FilterSidebarProps = {
  selectedCategories: string[];
  selectedLengths: string[];
  onToggleCategory: (option: string) => void;
  onToggleLength: (option: string) => void;
  onReset: () => void;
};

export default function FilterSidebar({
  selectedCategories,
  selectedLengths,
  onToggleCategory,
  onToggleLength,
  onReset,
}: FilterSidebarProps) {
  return (
    <div className="w-full shrink-0 lg:w-64">
      <div className="sticky top-24 space-y-2">
        <h3 className="text-lg font-bold text-secondary mb-8">Filters</h3>
        
        <FilterSection 
          title="Category"
          options={["Lace Front", "Full Lace", "Skin Systems", "Toupees", "Closures"]}
          selectedOptions={selectedCategories}
          toggleOption={onToggleCategory}
        />

        <FilterSection 
          title="Hair Length"
          options={["6\"", "12\"", "18\"", "22\"", "26\""]}
          selectedOptions={selectedLengths}
          toggleOption={onToggleLength}
        />

        <div className="pt-8">
           <button 
             type="button"
             onClick={onReset}
             className="text-xs font-bold text-primary hover:underline"
           >
              Reset All Filters
           </button>
        </div>
      </div>
    </div>
  );
}
