import { GlassCard } from "./GlassCard";
import { Snowflake, AlertTriangle, Flame, Lightbulb, TrendingUp, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "Stable" | "Warning" | "Critical";

const statusMap = {
  Stable: { icon: Snowflake, color: "text-success", bg: "bg-success/15", border: "border-success/30", grad: "bg-gradient-success", desc: "Glacier mass balance is healthy." },
  Warning: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/15", border: "border-warning/30", grad: "bg-gradient-warning", desc: "Accelerated melting detected." },
  Critical: { icon: Flame, color: "text-critical", bg: "bg-critical/15", border: "border-critical/30", grad: "bg-gradient-critical", desc: "Severe glacier retreat in progress." },
};

interface Props {
  status: Status;
  insights: string[];
}

export const StatusAndInsights = ({ status, insights }: Props) => {
  const s = statusMap[status];
  const Icon = s.icon;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <GlassCard className="space-y-4 relative overflow-hidden">
        <div className={cn("absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-40", s.grad)} />
        <div className="flex items-center gap-2 relative">
          <Snowflake className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-sm">Glacier Status</h3>
        </div>
        <div className="flex items-center gap-4 relative">
          <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center border", s.bg, s.border)}>
            <Icon className={cn("w-8 h-8", s.color)} strokeWidth={2.2} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Current Status</p>
            <p className={cn("text-2xl font-bold", s.color)}>{status}</p>
            <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">{s.desc}</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="space-y-4 lg:col-span-2">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-warning" />
          <h3 className="font-semibold text-sm">Smart Insights</h3>
        </div>
        <ul className="space-y-2.5">
          {insights.map((insight, i) => (
            <li
              key={i}
              className="flex items-start gap-3 p-3 rounded-xl bg-background/40 border border-border/40 hover:border-primary/40 transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0 mt-0.5">
                {i % 2 === 0 ? <TrendingUp className="w-3.5 h-3.5 text-primary-foreground" /> : <Leaf className="w-3.5 h-3.5 text-primary-foreground" />}
              </div>
              <p className="text-sm text-foreground/90 leading-relaxed">{insight}</p>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
};
