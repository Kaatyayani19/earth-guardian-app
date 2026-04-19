import { GlassCard } from "./GlassCard";
import { Activity, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  meltRate: number; // cm/year
  riskLevel: "Low" | "Medium" | "High";
  riskScore: number; // 0-100
  delta?: number;
}

const riskStyles = {
  Low: { grad: "bg-gradient-success", ring: "shadow-[0_0_40px_hsl(var(--success)/0.4)]", text: "text-success", chip: "bg-success/15 text-success border-success/30" },
  Medium: { grad: "bg-gradient-warning", ring: "shadow-[0_0_40px_hsl(var(--warning)/0.4)]", text: "text-warning", chip: "bg-warning/15 text-warning border-warning/30" },
  High: { grad: "bg-gradient-critical", ring: "shadow-[0_0_40px_hsl(var(--critical)/0.45)]", text: "text-critical", chip: "bg-critical/15 text-critical border-critical/30" },
};

export const PredictionCard = ({ meltRate, riskLevel, riskScore, delta = 0 }: Props) => {
  const s = riskStyles[riskLevel];
  return (
    <GlassCard strong className="space-y-6 h-full relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="flex items-center justify-between relative">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-lg">Prediction Output</h2>
        </div>
        <span className={cn("text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border", s.chip)}>
          {riskLevel} Risk
        </span>
      </div>

      <div className="text-center space-y-2 py-4">
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Predicted Glacier Melt Rate</p>
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-6xl md:text-7xl font-bold text-gradient-primary tabular-nums">
            {meltRate.toFixed(1)}
          </span>
          <span className="text-xl text-muted-foreground font-medium">cm/yr</span>
        </div>
        {delta !== 0 && (
          <div className={cn("inline-flex items-center gap-1 text-sm font-medium", delta > 0 ? "text-critical" : "text-success")}>
            {delta > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{delta > 0 ? "+" : ""}{delta.toFixed(1)} cm/yr vs baseline</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-medium text-muted-foreground">
          <span>Risk Index</span>
          <span className={s.text}>{riskScore.toFixed(0)}/100</span>
        </div>
        <div className="h-3 rounded-full bg-secondary/60 overflow-hidden relative">
          <div
            className={cn("h-full rounded-full transition-all duration-700 ease-out", s.grad, s.ring)}
            style={{ width: `${Math.min(100, Math.max(2, riskScore))}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-muted-foreground/70 font-mono uppercase tracking-wider">
          <span>Safe</span><span>Warning</span><span>Critical</span>
        </div>
      </div>
    </GlassCard>
  );
};
