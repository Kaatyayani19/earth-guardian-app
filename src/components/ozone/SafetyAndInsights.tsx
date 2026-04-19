import { AlertTriangle, Lightbulb, Shield, Sun } from "lucide-react";
import type { HumanInputs, RiskLevel } from "./types";

const tokenStyles = {
  safe: { bg: "bg-safe/15", border: "border-safe/40", text: "text-safe", icon: Shield },
  moderate: { bg: "bg-moderate/15", border: "border-moderate/40", text: "text-moderate", icon: Sun },
  high: { bg: "bg-high/15", border: "border-high/40", text: "text-high", icon: AlertTriangle },
  extreme: { bg: "bg-extreme/15", border: "border-extreme/40", text: "text-extreme", icon: AlertTriangle },
};

interface Props {
  risk: RiskLevel;
  uvIndex: number;
  human: HumanInputs;
  depletion: number;
}

export const SafetyAndInsights = ({ risk, uvIndex, human, depletion }: Props) => {
  const style = tokenStyles[risk.token];
  const Icon = style.icon;

  const insights = [
    uvIndex > 7
      ? "High UV index significantly increases ozone depletion in the upper atmosphere."
      : "Current UV levels are within manageable range for ozone stability.",
    human.aerosolsAvoided > 5
      ? "Reducing aerosol usage helps the ozone layer recover faster."
      : "Avoiding aerosol sprays can meaningfully slow ozone depletion.",
    depletion > 60
      ? "Atmospheric conditions suggest accelerated depletion — collective action needed."
      : "Atmospheric model predicts stable ozone behavior under current parameters.",
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* Safety card */}
      <div className={`glass-card relative overflow-hidden border-2 p-6 ${style.border}`}>
        <div className={`pointer-events-none absolute inset-0 ${style.bg} opacity-50`} />
        <div className="relative flex items-start gap-4">
          <div className={`rounded-2xl border ${style.border} ${style.bg} p-3 backdrop-blur`}>
            <Icon className={`h-7 w-7 ${style.text}`} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">UV Alert</span>
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${style.border} ${style.text}`}>
                {risk.label}
              </span>
            </div>
            <h3 className="mt-1 text-2xl font-bold">UV Index {uvIndex.toFixed(1)}</h3>
            <p className="mt-2 text-sm text-foreground/90">{risk.recommendation}</p>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <Badge>☀️ Sunscreen SPF 50+</Badge>
              <Badge>🕶️ UV Sunglasses</Badge>
              <Badge>🧥 Cover skin</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Smart insights */}
      <div className="glass-card p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-gradient-aurora p-2">
            <Lightbulb className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Smart Insights</h3>
            <p className="text-xs text-muted-foreground">AI-generated recommendations</p>
          </div>
        </div>

        <ul className="space-y-3">
          {insights.map((text, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-sm transition-all hover:border-uv-violet/40 hover:bg-white/10"
            >
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-gradient-aurora animate-pulse-glow" />
              <span className="text-foreground/90">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-foreground/80 backdrop-blur">
    {children}
  </span>
);
