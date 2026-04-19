import { cn } from "@/lib/utils";
import { forwardRef, HTMLAttributes } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  strong?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hover = true, strong = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        strong
          ? "bg-white/20 backdrop-blur-2xl border border-white/30"
          : "bg-white/10 backdrop-blur-xl border border-white/20",
        "rounded-2xl p-5 shadow-xl transition-all duration-300",
        hover && "hover:scale-[1.02] hover:shadow-2xl",
        className
      )}
      {...props}
    />
  )
);

GlassCard.displayName = "GlassCard";

