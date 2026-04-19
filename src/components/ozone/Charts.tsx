import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
  } from "recharts";
  
  interface Props {
    uvIndex: number;
    depletion: number;
  }
  
  const tooltipStyle = {
    background: "hsl(230 45% 10% / 0.95)",
    border: "1px solid hsl(220 40% 30%)",
    borderRadius: "0.75rem",
    fontSize: "12px",
    color: "hsl(210 40% 98%)",
  };
  
  const ChartCard = ({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) => (
    <div className="glass-card p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <div className="h-48">{children}</div>
    </div>
  );
  
  export const Charts = ({ uvIndex, depletion }: Props) => {
    const importance = [
      { name: "UV", value: 38 },
      { name: "Temp", value: 22 },
      { name: "Aerosol", value: 18 },
      { name: "Humidity", value: 12 },
      { name: "Pressure", value: 10 },
    ];
  
    const uvVsDepletion = Array.from({ length: 11 }, (_, i) => ({
      uv: i,
      depletion: Math.min(100, i * 4.2 + 12 + (i === Math.round(uvIndex) ? 0 : 0)),
    }));
  
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
    const trend = months.map((m, i) => ({
      month: m,
      ozone: 280 - i * 1.8 + Math.sin(i) * 6,
      current: i === months.length - 1 ? 280 - depletion * 0.3 : null,
    }));
  
    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <ChartCard title="Feature Importance" subtitle="What affects ozone most">
          <ResponsiveContainer>
            <BarChart data={importance} layout="vertical" margin={{ left: -10 }}>
              <defs>
                <linearGradient id="bar-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--uv-blue))" />
                  <stop offset="100%" stopColor="hsl(var(--uv-violet))" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} horizontal={false} />
              <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} axisLine={false} tickLine={false} width={60} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "hsl(var(--muted) / 0.3)" }} />
              <Bar dataKey="value" fill="url(#bar-grad)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
  
        <ChartCard title="UV vs Depletion" subtitle="Correlation curve">
          <ResponsiveContainer>
            <AreaChart data={uvVsDepletion}>
              <defs>
                <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--uv-pink))" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="hsl(var(--uv-pink))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="uv" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="depletion" stroke="hsl(var(--uv-pink))" strokeWidth={2} fill="url(#area-grad)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
  
        <ChartCard title="Historical Ozone Trend" subtitle="Dobson Units over time">
          <ResponsiveContainer>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={["dataMin - 10", "dataMax + 10"]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="ozone" stroke="hsl(var(--uv-cyan))" strokeWidth={2.5} dot={{ fill: "hsl(var(--uv-cyan))", r: 3 }} />
              <Line type="monotone" dataKey="current" stroke="hsl(var(--moderate))" strokeWidth={0} dot={{ fill: "hsl(var(--moderate))", r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    );
  };
  