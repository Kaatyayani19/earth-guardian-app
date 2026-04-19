import { GlassCard } from "./GlassCard";
import {
  Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend,
} from "recharts";
import { BarChart3, LineChart as LineIcon, GitCompare } from "lucide-react";

const featureData = [
  { name: "Temperature", value: 0.42 },
  { name: "Precipitation", value: 0.21 },
  { name: "Elevation", value: 0.18 },
  { name: "Humidity", value: 0.11 },
  { name: "Year", value: 0.08 },
];

const trendData = Array.from({ length: 12 }, (_, i) => ({
  year: 2014 + i,
  thickness: 100 - i * 2.4 - Math.random() * 1.5,
  predicted: 100 - i * 2.6,
}));

const compareData = Array.from({ length: 10 }, (_, i) => ({
  i: `S${i + 1}`,
  actual: 30 + Math.sin(i) * 8 + Math.random() * 4,
  predicted: 30 + Math.sin(i) * 8 + Math.random() * 5,
}));

const tooltipStyle = {
  background: "hsl(var(--card) / 0.95)",
  border: "1px solid hsl(var(--border))",
  borderRadius: 12,
  fontSize: 12,
  boxShadow: "0 8px 24px -8px hsl(200 80% 30% / 0.25)",
};

const axis = { stroke: "hsl(var(--muted-foreground))", fontSize: 11 };

export const Charts = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
    <GlassCard className="space-y-3">
      <div className="flex items-center gap-2">
        <BarChart3 className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-sm">Feature Importance</h3>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={featureData} layout="vertical" margin={{ left: 10, right: 10 }}>
          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
          <XAxis type="number" {...axis} />
          <YAxis dataKey="name" type="category" {...axis} width={85} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "hsl(var(--muted) / 0.4)" }} />
          <Bar dataKey="value" fill="url(#barGrad)" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>

    <GlassCard className="space-y-3">
      <div className="flex items-center gap-2">
        <GitCompare className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-sm">Actual vs Predicted</h3>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={compareData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="i" {...axis} />
          <YAxis {...axis} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Line type="monotone" dataKey="actual" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="predicted" stroke="hsl(var(--accent))" strokeWidth={2.5} strokeDasharray="5 5" dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </GlassCard>

    <GlassCard className="space-y-3">
      <div className="flex items-center gap-2">
        <LineIcon className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-sm">Glacier Thickness Trend</h3>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={trendData}>
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary-glow))" />
              <stop offset="100%" stopColor="hsl(var(--primary))" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="year" {...axis} />
          <YAxis {...axis} />
          <Tooltip contentStyle={tooltipStyle} />
          <Line type="monotone" dataKey="thickness" stroke="url(#lineGrad)" strokeWidth={3} dot={{ r: 3, fill: "hsl(var(--primary))" }} />
          <Line type="monotone" dataKey="predicted" stroke="hsl(var(--accent))" strokeWidth={2} strokeDasharray="4 4" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </GlassCard>
  </div>
);
