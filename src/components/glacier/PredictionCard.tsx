import { GlassCard } from "./GlassCard";
import { Activity, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  meltRate: number;
  riskLevel: "Low" | "Medium" | "High";
  riskScore: number;
  delta?: number;
}

export const PredictionCard = ({ meltRate, riskLevel, riskScore, delta = 0 }: Props) => {
  return (
    <GlassCard className="space-y-6 h-full">

      <h2 className="font-semibold text-lg flex items-center gap-2">
        <Activity className="w-5 h-5 text-primary" />
        Prediction Output
      </h2>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">Glacier Melt Rate</p>
        <h1 className="text-5xl font-bold text-primary">
          {meltRate?.toFixed(2) || "0"}
        </h1>
        <p className="text-sm text-muted-foreground">cm/year</p>
      </div>

      {delta !== 0 && (
        <div className={`flex items-center justify-center gap-2 ${delta > 0 ? "text-red-500" : "text-green-500"}`}>
          {delta > 0 ? <TrendingUp /> : <TrendingDown />}
          <span>{delta.toFixed(2)}</span>
        </div>
      )}

      <div className="text-center">
        <p>Risk: {riskLevel}</p>
        <p>{riskScore.toFixed(0)}%</p>
      </div>

    </GlassCard>
  );
};