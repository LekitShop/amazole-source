import React from "react";
import { Button, ButtonProps } from "./ui/button";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PremiumButtonProps extends ButtonProps {
  pulse?: boolean;
}

export const PremiumButton = React.forwardRef<HTMLButtonElement, PremiumButtonProps>(
  ({ className, children, pulse = false, ...props }, ref) => {
    return (
      <div className={cn("relative inline-block w-full sm:w-auto", className)}>
        {pulse && (
          <div className="absolute -inset-1 rounded-2xl bg-primary/30 animate-ping blur-sm" />
        )}
        <Button
          ref={ref}
          size="lg"
          className={cn("w-full sm:w-auto relative z-10 overflow-hidden group", className)}
          {...props}
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          <span className="relative z-10 flex items-center justify-center gap-2">
            {children}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </Button>
      </div>
    );
  }
);

PremiumButton.displayName = "PremiumButton";
