import { TrendingDown, TrendingUp } from "lucide-react";
import type { RiskLevel } from "./types";

interface Props {
  depletion: number;
  adjusted: number;
  risk: RiskLevel;
  uvIndex: number;
}

const tokenColors = {
  safe: "hsl(var(--safe))",
  moderate: "hsl(var(--moderate))",
  high: "hsl(var(--high))",
  extreme: "hsl(var(--extreme))",
};

export const PredictionPanel = ({ depletion, adjusted, risk, uvIndex }: Props) => {

  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(100, Math.max(0, depletion)) / 100;
  const offset = circumference * (1 - pct);
  const color = tokenColors[risk.token];
  const trendingDown = adjusted < depletion;

  return (
    <section className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg relative overflow-hidden animate-scale-in">

      {/* glow background */}
      <div className="pointer-events-none absolute inset-0 opacity-40 blur-2xl"
        style={{ background: color }}
      />

      <div className="relative">

        {/* HEADER */}
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            Ozone Depletion Prediction
          </h2>

          <span
            className="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider"
            style={{
              color,
              borderColor: `${color}55`,
              backgroundColor: `${color}1a`,
            }}
          >
            {risk.label} Risk
          </span>
        </div>

        <p className="text-xs text-white/60">
          AI-driven atmospheric modeling
        </p>

        {/* GAUGE */}
        <div className="my-8 flex flex-col items-center">

          <div className="relative h-56 w-56">

            <svg className="h-full w-full -rotate-90" viewBox="0 0 220 220">
              <defs>
                <linearGradient id="gauge-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity="1" />
                  <stop offset="100%" stopColor={color} stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <circle
                cx="110"
                cy="110"
                r={radius}
                stroke="white"
                strokeOpacity="0.15"
                strokeWidth="14"
                fill="none"
              />

              <circle
                cx="110"
                cy="110"
                r={radius}
                stroke="url(#gauge-grad)"
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{
                  transition: "stroke-dashoffset 0.8s ease",
                  filter: `drop-shadow(0 0 12px ${color})`,
                }}
              />
            </svg>

            {/* center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs uppercase tracking-widest text-white/60">
                Depletion Index
              </span>

              <span className="text-6xl font-bold text-white tabular-nums">
                {depletion.toFixed(1)}
              </span>

              <span className="text-sm text-white/60">/ 100</span>
            </div>

          </div>

          {/* STATS */}
          <div className="mt-6 grid w-full grid-cols-3 gap-3">

            <Stat label="UV Index" value={uvIndex.toFixed(1)} />

            <Stat
              label="Adjusted"
              value={adjusted.toFixed(1)}
              icon={
                trendingDown
                  ? <TrendingDown className="h-3.5 w-3.5 text-green-400" />
                  : <TrendingUp className="h-3.5 w-3.5 text-red-400" />
              }
            />

            <Stat
              label="Status"
              value={risk.label}
              customColor={color}
            />

          </div>

        </div>

      </div>
    </section>
  );
};

const Stat = ({
  label,
  value,
  customColor,
  icon,
}: {
  label: string;
  value: string;
  customColor?: string;
  icon?: React.ReactNode;
}) => (
  <div className="rounded-xl border border-white/20 bg-white/10 backdrop-blur-md p-3 text-center">

    <div className="text-[10px] uppercase tracking-wider text-white/60">
      {label}
    </div>

    <div
      className="mt-1 flex items-center justify-center gap-1 text-lg font-semibold text-white"
      style={customColor ? { color: customColor } : undefined}
    >
      {value}
      {icon}
    </div>

  </div>
);